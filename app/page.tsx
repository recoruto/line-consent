"use client"

import { useState } from "react"
import { supabase } from "./lib/supabase"

export default function Home() {
  const [loading, setLoading] = useState(false)

  const handleAgree = async () => {
    setLoading(true)

    const { error } = await supabase.from("consents").insert([
      {
        line_user_id: "test-user-123",
        terms_version: "v1.0"
      }
    ])

    if (error) {
      alert("保存エラー: " + error.message)
    } else {
      alert("保存成功！")
    }

    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-10 rounded-2xl shadow-xl text-center max-w-md">
        <h1 className="text-2xl font-bold text-green-700 mb-4">
          就労に強い親の会
        </h1>
        <p className="text-gray-600 mb-6">
          利用規約への同意が必要です
        </p>
        <button
          onClick={handleAgree}
          disabled={loading}
          className="w-full bg-green-700 text-white py-3 rounded-xl hover:opacity-90 transition disabled:opacity-50"
        >
          {loading ? "保存中..." : "同意して参加"}
        </button>
      </div>
    </div>
  )
}