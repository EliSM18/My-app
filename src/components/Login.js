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

function Login({ onLoginSuccess }) {
   const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [remember, setRemember] = useState(true);
  
    // Estados de UI para el login
    const [errors, setErrors] = useState({ email: "", password: "" });
    const [isLoading, setIsLoading] = useState(false);
    const [status, setStatus] = useState("idle"); // idle | success | error
    const [message, setMessage] = useState("");
    const [isLoggedIn, setIsLoggedIn] = useState(false); // Nuevo estado para la navegación
  
}
export default Login;