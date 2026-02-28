"use client"

import { useEffect, useState } from "react"
import liff from "@line/liff"
import { supabase } from "./lib/supabase"

export default function Home() {
  const [loading, setLoading] = useState(false)
  const [userId, setUserId] = useState<string | null>(null)

  useEffect(() => {
    liff.init({ liffId: "2009267684-Gb7yIPK9" }).then(() => {
      if (!liff.isLoggedIn()) {
        liff.login()
      } else {
        liff.getProfile().then((profile) => {
          setUserId(profile.userId)
        })
      }
    })
  }, [])

  const handleAgree = async () => {
    if (!userId) return alert("ユーザー情報取得できていません")

    setLoading(true)

    const { error } = await supabase.from("consents").insert([
      {
        line_user_id: userId,
        terms_version: "v1.0",
      },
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