import fs from 'fs';
import path from 'path';

// Asegurar que el directorio data existe
const dataDir = path.join(process.cwd(), 'data');
const dataFilePath = path.join(dataDir, 'leads.json');

// Crear directorio si no existe
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Crear archivo inicial si no existe
if (!fs.existsSync(dataFilePath)) {
  fs.writeFileSync(dataFilePath, JSON.stringify([], null, 2), 'utf8');
}

/**
 * Lee todos los leads desde el archivo JSON
 */
export function getLeads() {
  try {
    const fileContents = fs.readFileSync(dataFilePath, 'utf8');
    return JSON.parse(fileContents);
  } catch (error) {
    console.error('Error reading leads:', error);
    return [];
  }
}

/**
 * Guarda los leads en el archivo JSON
 */
export function saveLeads(leads) {
  try {
    fs.writeFileSync(dataFilePath, JSON.stringify(leads, null, 2), 'utf8');
    return true;
  } catch (error) {
    console.error('Error saving leads:', error);
    return false;
  }
}

/**
 * Obtiene un lead por ID
 */
export function getLeadById(id) {
  const leads = getLeads();
  return leads.find(lead => lead.id === id) || null;
}

/**
 * Actualiza un lead específico
 */
export function updateLead(leadId, updates) {
  const leads = getLeads();
  const index = leads.findIndex(lead => lead.id === leadId);
  
  if (index === -1) {
    return null;
  }
  
  leads[index] = { ...leads[index], ...updates };
  
  // Actualizar último mensaje si hay mensajes
  if (leads[index].messages && leads[index].messages.length > 0) {
    const lastMessage = leads[index].messages[leads[index].messages.length - 1];
    leads[index].lastMessage = lastMessage.text;
  }
  
  saveLeads(leads);
  return leads[index];
}

/**
 * Agrega un mensaje a un lead
 */
export function addMessageToLead(leadId, message) {
  const lead = getLeadById(leadId);
  if (!lead) {
    return null;
  }
  
  const newMessage = {
    id: Date.now().toString(),
    ...message,
    timestamp: new Date().toISOString()
  };
  
  const updatedMessages = [...(lead.messages || []), newMessage];
  
  return updateLead(leadId, {
    messages: updatedMessages,
    lastMessage: message.text
  });
}
