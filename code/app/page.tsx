"use client"

import { useState } from "react"
import { Heart, X, User } from "lucide-react"
import ProfileCard from "@/components/profile-card"
import ProfileForm from "@/components/profile-form"
import "@/styles/page.css"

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

const mockProfiles: Profile[] = [
  {
    id: 1,
    name: "María",
    age: 24,
    gender: "female",
    username: "maria_smile",
    email: "maria@example.com",
    location: "Madrid, España",
    image: "/young-professional-woman.png",
  },
  {
    id: 2,
    name: "Sofia",
    age: 26,
    gender: "female",
    username: "sofia_adventure",
    email: "sofia@example.com",
    location: "Barcelona, España",
    image: "/beautiful-woman-outdoor-photo.jpg",
  },
  {
    id: 3,
    name: "Laura",
    age: 23,
    gender: "female",
    username: "laura_creative",
    email: "laura@example.com",
    location: "Valencia, España",
    image: "/woman-modern-lifestyle-photo.jpg",
  },
  {
    id: 4,
    name: "Carlos",
    age: 28,
    gender: "male",
    username: "carlos_viajero",
    email: "carlos@example.com",
    location: "Madrid, España",
    image: "/handsome-man-portrait-outdoors.jpg",
  },
  {
    id: 5,
    name: "Diego",
    age: 25,
    gender: "male",
    username: "diego_sports",
    email: "diego@example.com",
    location: "Barcelona, España",
    image: "/fit-man-athletic-photo.jpg",
  },
]

export default function Home() {
  const [profiles, setProfiles] = useState(mockProfiles)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [showForm, setShowForm] = useState(false)
  const [likedProfiles, setLikedProfiles] = useState<number[]>([])
  const [animationDirection, setAnimationDirection] = useState<"left" | "right" | null>(null)

  const currentProfile = profiles[currentIndex]

  const handleLike = () => {
    setAnimationDirection("right")
    setLikedProfiles([...likedProfiles, currentProfile.id])
    setTimeout(() => {
      setCurrentIndex((prev) => prev + 1)
      setAnimationDirection(null)
    }, 500)
  }

  const handlePass = () => {
    setAnimationDirection("left")
    setTimeout(() => {
      setCurrentIndex((prev) => prev + 1)
      setAnimationDirection(null)
    }, 500)
  }

  const handleAddProfile = (newProfile: Profile) => {
    setProfiles([...profiles, { ...newProfile, id: profiles.length + 1 }])
    setShowForm(false)
  }

  if (showForm) {
    return <ProfileForm onAddProfile={handleAddProfile} onCancel={() => setShowForm(false)} />
  }

  if (currentIndex >= profiles.length) {
    return (
      <div className="gradient-bg end-screen">
        <div className="end-screen-content">
          <div className="heart-icon">
            <Heart style={{ width: "40px", height: "40px", color: "white", fill: "white" }} />
          </div>
          <h2 className="end-screen-title">¡No hay más perfiles!</h2>
          <p className="end-screen-text">Has revisado todos los perfiles disponibles. ¡Vuelve pronto para más!</p>
          <div className="end-screen-buttons">
            <button onClick={() => setCurrentIndex(0)} className="button-primary">
              Reiniciar
            </button>
            <button onClick={() => setShowForm(true)} className="button-secondary">
              <User style={{ width: "16px", height: "16px", marginRight: "8px" }} />
              Crear Perfil
            </button>
          </div>
          {likedProfiles.length > 0 && (
            <p className="end-screen-stats">
              Te han gustado <span style={{ fontWeight: "bold", color: "var(--primary)" }}>{likedProfiles.length}</span>{" "}
              perfiles
            </p>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="gradient-bg main-container">
      <div className="content-wrapper">
        {/* Header */}
        <div className="header">
          <h1 className="title">Dating App</h1>
          <button onClick={() => setShowForm(true)} className="create-button">
            <User style={{ width: "16px", height: "16px", marginRight: "6px" }} />
            <span>Crear Perfil</span>
          </button>
        </div>

        {/* Profile Card */}
        <div className="card-container">
          {currentProfile && <ProfileCard profile={currentProfile} animationDirection={animationDirection} />}
        </div>

        {/* Action Buttons */}
        <div className="action-buttons">
          <button onClick={handlePass} className="button-pass">
            <X style={{ width: "24px", height: "24px" }} />
          </button>
          <button onClick={handleLike} className="button-like">
            <Heart style={{ width: "24px", height: "24px", fill: "currentColor" }} />
          </button>
        </div>

        {/* Stats */}
        <div className="stats">
          <p>
            {currentIndex + 1} de {profiles.length}
          </p>
          {likedProfiles.length > 0 && <p className="stats-likes">❤️ {likedProfiles.length} likes</p>}
        </div>
      </div>
    </div>
  )
}
