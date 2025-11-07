"use client"

import type React from "react"

import { useState } from "react"
import { User, Save } from "lucide-react"

export default function DashboardProfile() {
  const [formData, setFormData] = useState({
    fullName: "John Doe",
    email: "john@example.com",
    phone: "+1 (555) 123-4567",
    address: "123 Main Street, New York, NY 10001",
    profileImage: "/placeholder.svg",
  })

  const [isSaving, setIsSaving] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSave = async () => {
    setIsSaving(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsSaving(false)
    alert("Profile updated successfully!")
  }

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-2">Profile Settings</h2>
        <p className="opacity-70">Update your personal information</p>
      </div>

      <div className="space-y-6">
        {/* Profile Image */}
        <div className="flex flex-col items-center gap-4">
          <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center">
            <User size={48} className="opacity-50" />
          </div>
          <button className="text-primary hover:text-secondary text-sm font-medium">Change Profile Picture</button>
        </div>

        {/* Form Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Full Name */}
          <div>
            <label className="block text-sm font-medium mb-2">Full Name</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium mb-2">Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-medium mb-2">Phone Number</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* Address */}
          <div>
            <label className="block text-sm font-medium mb-2">Address</label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>

        {/* Save Button */}
        <div className="flex gap-4 pt-4">
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="px-6 py-3 bg-primary text-background rounded-lg font-semibold hover:bg-secondary disabled:opacity-50 transition-colors flex items-center gap-2"
          >
            <Save size={18} />
            {isSaving ? "Saving..." : "Save Changes"}
          </button>
          <button className="px-6 py-3 border border-border rounded-lg font-semibold hover:bg-muted transition-colors">
            Cancel
          </button>
        </div>

        {/* Danger Zone */}
        <div className="mt-12 pt-8 border-t border-border">
          <h3 className="text-lg font-bold mb-4 text-destructive">Danger Zone</h3>
          <p className="opacity-70 mb-4 text-sm">
            Permanently delete your account and all associated data. This action cannot be undone.
          </p>
          <button className="px-6 py-3 border border-destructive text-destructive rounded-lg font-semibold hover:bg-destructive/10 transition-colors">
            Delete Account
          </button>
        </div>
      </div>
    </div>
  )
}
