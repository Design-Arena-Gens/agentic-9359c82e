'use client'

import { useState } from 'react'
import Image from 'next/image'

export default function Home() {
  const [imageUrl, setImageUrl] = useState<string>('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string>('')

  const generateImage = async () => {
    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt: 'A white t-shirt wearing avatar character and Popeye the sailor man sitting together on a modern bench, both eating a huge delicious pizza, on a street in a futuristic high-tech city in Switzerland with Swiss Alps in the background, beautiful architecture, sunny day, photorealistic, highly detailed, 4k'
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate image')
      }

      setImageUrl(data.imageUrl)
    } catch (err: any) {
      setError(err.message || 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      padding: '2rem',
    }}>
      <h1 style={{
        fontSize: '2.5rem',
        marginBottom: '1rem',
        textAlign: 'center',
        textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
      }}>
        Avatar & Popeye's Pizza Adventure
      </h1>

      <p style={{
        fontSize: '1.2rem',
        marginBottom: '2rem',
        textAlign: 'center',
        maxWidth: '600px',
        opacity: 0.9,
      }}>
        Watch as a white t-shirt wearing avatar and Popeye enjoy a big pizza on a bench in a high-tech Swiss city!
      </p>

      <button
        onClick={generateImage}
        disabled={loading}
        style={{
          padding: '1rem 2rem',
          fontSize: '1.2rem',
          fontWeight: 'bold',
          color: 'white',
          background: loading ? '#999' : 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
          border: 'none',
          borderRadius: '50px',
          cursor: loading ? 'not-allowed' : 'pointer',
          boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
          transition: 'all 0.3s ease',
          marginBottom: '2rem',
        }}
      >
        {loading ? 'Generating...' : 'Generate Image'}
      </button>

      {error && (
        <div style={{
          padding: '1rem',
          background: 'rgba(255, 0, 0, 0.2)',
          border: '2px solid rgba(255, 0, 0, 0.5)',
          borderRadius: '10px',
          marginBottom: '1rem',
        }}>
          {error}
        </div>
      )}

      {imageUrl && (
        <div style={{
          position: 'relative',
          width: '100%',
          maxWidth: '1024px',
          aspectRatio: '1',
          borderRadius: '20px',
          overflow: 'hidden',
          boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
        }}>
          <Image
            src={imageUrl}
            alt="Avatar and Popeye eating pizza in Switzerland"
            fill
            style={{ objectFit: 'contain' }}
            priority
          />
        </div>
      )}
    </main>
  )
}
