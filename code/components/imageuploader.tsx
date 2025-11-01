"use client"

import { useState, useRef } from "react"
import { Upload } from "lucide-react"

interface ImageUploaderProps {
  onSelect: (previewUrl: string) => void
  initialPreview?: string
}

export function ImageUploader({ onSelect, initialPreview = "/professional-headshot.png" }: ImageUploaderProps) {
  const [preview, setPreview] = useState(initialPreview)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const url = URL.createObjectURL(file)
      setPreview(url)
      onSelect(url) // Notifica al padre
    }
  }

  const handleClick = () => {
    fileInputRef.current?.click()
  }

  return (
    <div className="photo-section">
      <label className="photo-label">Foto de Perfil</label>
      <div className="photo-preview" onClick={handleClick} style={{ cursor: "pointer" }}>
        <img src={preview} alt="Preview" className="preview-image" />
        <div className="photo-overlay">
          <Upload style={{ width: "32px", height: "32px", color: "white" }} />
        </div>
      </div>
      <p className="photo-hint">Haz clic para subir una imagen</p>

      {/* Input oculto */}
      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        ref={fileInputRef}
        style={{ display: "none" }}
      />
    </div>
  )
}