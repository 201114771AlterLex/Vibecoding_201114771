"use client"

import type React from "react"
import { useState } from "react"
import { X, Upload } from "lucide-react"
import { ImageUploader } from "@/components/imageuploader"
import "@/styles/profile-form.css"

interface Profile {
  id: number
  name: string
  age: number
  gender: "male" | "female"
  username: string
  email: string
  location: string
  image: string
}

interface ProfileFormProps {
  onAddProfile: (profile: Profile) => void
  onCancel: () => void
}

export default function ProfileForm({ onAddProfile, onCancel }: ProfileFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    birthDate: "",
    username: "",
    email: "",
    location: "",
    gender: "female" as const,
    image: "/professional-headshot.png",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const calculateAge = (birthDate: string) => {
    const today = new Date()
    const birth = new Date(birthDate)
    let age = today.getFullYear() - birth.getFullYear()
    const monthDiff = today.getMonth() - birth.getMonth()
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--
    }
    return age
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const age = calculateAge(formData.birthDate)

    if (age < 20) {
      alert("Debes tener al menos 20 años")
      return
    }

    const newProfile: Profile = {
      id: 0,
      name: formData.name,
      age: age,
      gender: formData.gender,
      username: formData.username,
      email: formData.email,
      location: formData.location,
      image: formData.image,
    }

    onAddProfile(newProfile)
  }

  return (
    <div className="gradient-bg form-container">
      <div className="form-wrapper">
        {/* Header */}
        <div className="form-header">
          <h1 className="form-title">Crear Perfil</h1>
          <button onClick={onCancel} className="close-button">
            <X style={{ width: "24px", height: "24px" }} />
          </button>
        </div>

        {/* Form Card */}
        <div className="form-card">
          <form onSubmit={handleSubmit} className="form">
            {/* Photo Preview */}
            <ImageUploader
              initialPreview={formData.image}
              onSelect={(previewUrl) => {
                setFormData((prev) => ({ ...prev, image: previewUrl }))
              }}
            />

            {/* Name */}
            <div className="form-group">
              <label className="label">Nombre</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Ej: María"
                required
                className="input"
              />
            </div>

            {/* Birth Date */}
            <div className="form-group">
              <label className="label">Fecha de Nacimiento</label>
              <input
                type="date"
                name="birthDate"
                value={formData.birthDate}
                onChange={handleChange}
                required
                className="input"
              />
            </div>

            {/* Gender */}
            <div className="form-group">
              <label className="label">Género</label>
              <select name="gender" value={formData.gender} onChange={handleChange} className="select">
                <option value="female">Mujer</option>
                <option value="male">Hombre</option>
              </select>
            </div>

            {/* Username */}
            <div className="form-group">
              <label className="label">Nombre de Usuario</label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Ej: maria_smile"
                required
                className="input"
              />
            </div>

            {/* Email */}
            <div className="form-group">
              <label className="label">Correo Electrónico</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Ej: maria@example.com"
                required
                className="input"
              />
            </div>

            {/* Location */}
            <div className="form-group">
              <label className="label">Ubicación Geográfica</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="Ej: Madrid, España"
                required
                className="input"
              />
            </div>

            {/* Buttons */}
            <div className="button-group">
              <button type="button" onClick={onCancel} className="button-cancel">
                Cancelar
              </button>
              <button type="submit" className="button-submit">
                Crear Perfil
              </button>
            </div>
          </form>
        </div>

        {/* Info */}
        <p className="form-info">Al crear un perfil aceptas nuestros términos de servicio</p>
      </div>
    </div>
  )
}
