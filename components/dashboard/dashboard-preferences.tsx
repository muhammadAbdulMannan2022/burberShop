"use client"

import { useState } from "react"
import { Bell, Mail, MessageSquare } from "lucide-react"

export default function DashboardPreferences() {
  const [preferences, setPreferences] = useState({
    emailReminders: true,
    smsReminders: false,
    newOffers: true,
    newsletter: true,
    darkMode: false,
    twoFactor: false,
  })

  const handleToggle = (key: string) => {
    setPreferences((prev) => ({
      ...prev,
      [key]: !prev[key],
    }))
  }

  const handleSave = () => {
    alert("Preferences saved successfully!")
  }

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-2">Preferences</h2>
        <p className="opacity-70">Manage your notification and account preferences</p>
      </div>

      <div className="space-y-6">
        {/* Notifications Section */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
            <Bell size={20} />
            Notifications
          </h3>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Mail size={18} className="opacity-70" />
                <div>
                  <p className="font-medium">Email Reminders</p>
                  <p className="text-sm opacity-70">Get appointment reminders via email</p>
                </div>
              </div>
              <input
                type="checkbox"
                checked={preferences.emailReminders}
                onChange={() => handleToggle("emailReminders")}
                className="w-5 h-5 rounded cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <MessageSquare size={18} className="opacity-70" />
                <div>
                  <p className="font-medium">SMS Reminders</p>
                  <p className="text-sm opacity-70">Get appointment reminders via SMS</p>
                </div>
              </div>
              <input
                type="checkbox"
                checked={preferences.smsReminders}
                onChange={() => handleToggle("smsReminders")}
                className="w-5 h-5 rounded cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-border">
              <div>
                <p className="font-medium">Special Offers</p>
                <p className="text-sm opacity-70">Receive notifications about deals and promotions</p>
              </div>
              <input
                type="checkbox"
                checked={preferences.newOffers}
                onChange={() => handleToggle("newOffers")}
                className="w-5 h-5 rounded cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Newsletter</p>
                <p className="text-sm opacity-70">Subscribe to our weekly newsletter</p>
              </div>
              <input
                type="checkbox"
                checked={preferences.newsletter}
                onChange={() => handleToggle("newsletter")}
                className="w-5 h-5 rounded cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Account Security Section */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="font-bold text-lg mb-4">Account Security</h3>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Two-Factor Authentication</p>
                <p className="text-sm opacity-70">Add an extra layer of security to your account</p>
              </div>
              <input
                type="checkbox"
                checked={preferences.twoFactor}
                onChange={() => handleToggle("twoFactor")}
                className="w-5 h-5 rounded cursor-pointer"
              />
            </div>

            <button className="text-primary hover:text-secondary font-medium text-sm">Change Password</button>
          </div>
        </div>

        {/* Save Button */}
        <button
          onClick={handleSave}
          className="w-full px-6 py-3 bg-primary text-background rounded-lg font-semibold hover:bg-secondary transition-colors"
        >
          Save Preferences
        </button>
      </div>
    </div>
  )
}
