 import React, { useState, useEffect } from "react";
 import { 
  Eye, 
  EyeOff, 
  Lock, 
  Mail, 
  Loader2, 
  ShieldCheck,
  FolderUp, // Icono para subir
  FileText, // Icono de archivo
  Download, // Icono de descarga
  Trash2, // Icono de borrar
  Plus, // Icono de añadir
  LogOut // Icono de cerrar sesión
} from "lucide-react"; // Iconos

function GestionArchivos({ onLogout }) {
      const [files, setFiles] = useState([
    { id: 1, name: "ReporteAnual.pdf", size: "1.2 MB", author:"Juan Pérez", uploadedAt: "2023-10-26" },
    { id: 2, name: "PresentacionProyecto.pptx", size: "3.5 MB", author:"María López", uploadedAt: "2023-10-25" },
    { id: 3, name: "DocumentoImportante.docx", size: "850 KB", author:"Carlos García", uploadedAt: "2023-10-24" },
  ]);
  const [uploadStatus, setUploadStatus] = useState({ status: "idle", message: "" });
  const [isUploading, setIsUploading] = useState(false);

  
}

 export default GestionArchivos;