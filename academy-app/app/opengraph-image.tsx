import { ImageResponse } from "next/og";

export const alt = "IA para audio y vídeo · webinar gratuito de Local Reset Academy";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width:"100%",height:"100%",display:"flex",flexDirection:"column",justifyContent:"space-between",padding:"64px",background:"#0b0d12",color:"#f5f3ef" }}>
      <div style={{ display:"flex",fontSize:35,fontWeight:700,letterSpacing:2 }}>LOCAL RESET <span style={{color:"#f4e85b",marginLeft:12}}>ACADEMY</span></div>
      <div style={{ display:"flex",flexDirection:"column",fontSize:94,fontWeight:900,lineHeight:0.98,letterSpacing:-4 }}><span>IA PARA AUDIO</span><span style={{color:"#f4e85b"}}>Y VÍDEO</span></div>
      <div style={{display:"flex",alignItems:"center",gap:25}}><div style={{ display:"flex",background:"#f4e85b",color:"#0b0d12",padding:"14px 20px",fontSize:28,fontWeight:800 }}>WEBINAR GRATUITO</div><div style={{ display:"flex",fontSize:26 }}>CON JONATHAN CASTILLA</div></div>
    </div>, size);
}
