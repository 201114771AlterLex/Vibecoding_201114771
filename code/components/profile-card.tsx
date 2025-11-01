"use client"

import "@/styles/profile-card.css"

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

interface ProfileCardProps {
  profile: Profile
  animationDirection: "left" | "right" | null
}

export default function ProfileCard({ profile, animationDirection }: ProfileCardProps) {
  const animationClass =
    animationDirection === "right" ? "animate-swipe-right" : animationDirection === "left" ? "animate-swipe-left" : ""

  return (
    <div className={`card-wrapper ${animationClass}`}>
      {/* Background Image */}
      <div className="image-container">
        <img src={profile.image || "/placeholder.svg"} alt={profile.name} className="image" />
        {/* Gradient Overlay */}
        <div className="gradient-overlay" />
      </div>

      {/* Content */}
      <div className="card-content-wrapper">
        {/* Name and Age */}
        <h2 className="name-age">
          {profile.name}, <span className="age">{profile.age}</span>
        </h2>

        {/* Location */}
        <p className="location">
          <span className="location-icon">📍</span>
          {profile.location}
        </p>

        {/* Username */}
        <div className="username">
          <span className="username-icon">@</span>
          <p>{profile.username}</p>
        </div>

        {/* Gender Badge */}
        <div className="badge-container">
          <span className="badge">{profile.gender === "female" ? "👩 Mujer" : "👨 Hombre"}</span>
        </div>
      </div>
    </div>
  )
}
