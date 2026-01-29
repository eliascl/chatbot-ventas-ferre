#!/usr/bin/env node

/**
 * Script de verificación pre-deployment
 * Verifica que todos los archivos necesarios existan y estén correctos
 */

const fs = require('fs');
const path = require('path');

const errors = [];
const warnings = [];

console.log('🔍 Verificando proyecto para deployment...\n');

// Verificar archivos críticos
const criticalFiles = [
  'package.json',
  'next.config.js',
  'tailwind.config.js',
  'postcss.config.js',
  'jsconfig.json',
  'data/leads.json',
  'app/layout.js',
  'app/page.js',
  'app/dashboard/page.js',
  'app/globals.css',
];

console.log('📁 Verificando archivos críticos...');
criticalFiles.forEach(file => {
  const filePath = path.join(process.cwd(), file);
  if (!fs.existsSync(filePath)) {
    errors.push(`❌ Archivo faltante: ${file}`);
  } else {
    console.log(`  ✅ ${file}`);
  }
});

// Verificar estructura de directorios
console.log('\n📂 Verificando estructura de directorios...');
const criticalDirs = [
  'app',
  'app/api',
  'app/api/leads',
  'app/api/chat',
  'app/api/score',
  'app/dashboard',
  'components',
  'lib',
  'data',
];

criticalDirs.forEach(dir => {
  const dirPath = path.join(process.cwd(), dir);
  if (!fs.existsSync(dirPath)) {
    errors.push(`❌ Directorio faltante: ${dir}`);
  } else {
    console.log(`  ✅ ${dir}`);
  }
});

// Verificar package.json
console.log('\n📦 Verificando package.json...');
try {
  const packageJson = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'package.json'), 'utf8'));
  
  if (!packageJson.scripts || !packageJson.scripts.build) {
    errors.push('❌ Script "build" faltante en package.json');
  } else {
    console.log('  ✅ Script build encontrado');
  }
  
  if (!packageJson.scripts || !packageJson.scripts.start) {
    warnings.push('⚠️  Script "start" faltante en package.json (recomendado para producción)');
  } else {
    console.log('  ✅ Script start encontrado');
  }
  
  if (!packageJson.dependencies || !packageJson.dependencies.next) {
    errors.push('❌ Next.js no encontrado en dependencies');
  } else {
    console.log(`  ✅ Next.js ${packageJson.dependencies.next}`);
  }
} catch (error) {
  errors.push(`❌ Error leyendo package.json: ${error.message}`);
}

// Verificar que data/leads.json sea válido JSON
console.log('\n📄 Verificando data/leads.json...');
try {
  const leadsPath = path.join(process.cwd(), 'data', 'leads.json');
  const leadsContent = fs.readFileSync(leadsPath, 'utf8');
  const leads = JSON.parse(leadsContent);
  
  if (!Array.isArray(leads)) {
    errors.push('❌ data/leads.json debe ser un array');
  } else {
    console.log(`  ✅ ${leads.length} leads encontrados`);
  }
} catch (error) {
  errors.push(`❌ Error en data/leads.json: ${error.message}`);
}

// Verificar que no haya referencias a localhost en código
console.log('\n🌐 Verificando referencias a localhost...');
const codeFiles = [
  'app',
  'components',
  'lib',
].map(dir => {
  const dirPath = path.join(process.cwd(), dir);
  if (fs.existsSync(dirPath)) {
    return getAllFiles(dirPath);
  }
  return [];
}).flat();

let localhostFound = false;
codeFiles.forEach(file => {
  if (file.endsWith('.js') || file.endsWith('.jsx')) {
    const content = fs.readFileSync(file, 'utf8');
    if (content.includes('localhost:3000') || content.includes('127.0.0.1')) {
      warnings.push(`⚠️  Posible referencia a localhost en: ${path.relative(process.cwd(), file)}`);
      localhostFound = true;
    }
  }
});

if (!localhostFound) {
  console.log('  ✅ No se encontraron referencias hardcodeadas a localhost');
}

// Resumen
console.log('\n' + '='.repeat(50));
console.log('📊 RESUMEN DE VERIFICACIÓN\n');

if (errors.length === 0 && warnings.length === 0) {
  console.log('✅ ¡Todo está listo para deployment!\n');
  console.log('Próximos pasos:');
  console.log('  1. Ejecuta: npm run build');
  console.log('  2. Si compila sin errores, despliega con:');
  console.log('     - Vercel: vercel');
  console.log('     - Netlify: netlify deploy --prod');
  console.log('     - Servidor propio: npm start');
  process.exit(0);
} else {
  if (errors.length > 0) {
    console.log('❌ ERRORES ENCONTRADOS:');
    errors.forEach(error => console.log(`  ${error}`));
    console.log('');
  }
  
  if (warnings.length > 0) {
    console.log('⚠️  ADVERTENCIAS:');
    warnings.forEach(warning => console.log(`  ${warning}`));
    console.log('');
  }
  
  if (errors.length > 0) {
    console.log('❌ Por favor corrige los errores antes de desplegar.');
    process.exit(1);
  } else {
    console.log('⚠️  Hay advertencias pero puedes proceder con el deployment.');
    process.exit(0);
  }
}

function getAllFiles(dirPath, arrayOfFiles = []) {
  const files = fs.readdirSync(dirPath);
  
  files.forEach(file => {
    const filePath = path.join(dirPath, file);
    if (fs.statSync(filePath).isDirectory()) {
      arrayOfFiles = getAllFiles(filePath, arrayOfFiles);
    } else {
      arrayOfFiles.push(filePath);
    }
  });
  
  return arrayOfFiles;
}
