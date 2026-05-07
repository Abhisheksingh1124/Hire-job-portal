import Webcam from "react-webcam"
import { useEffect, useRef, useState } from "react"
import * as faceapi from "face-api.js"

function Proctoring() {

  const webcamRef = useRef(null)

  const [faceStatus, setFaceStatus] = useState("Loading AI...")
  const [tabSwitches, setTabSwitches] = useState(0)

  // Load AI Model
  useEffect(() => {

    const loadModels = async () => {

      await faceapi.nets.tinyFaceDetector.loadFromUri("/models")

      setFaceStatus("AI Ready")

    }

    loadModels()

  }, [])

  // Detect Faces
  useEffect(() => {

    const interval = setInterval(async () => {

      if (
        webcamRef.current &&
        webcamRef.current.video.readyState === 4
      ) {

        const detections = await faceapi.detectAllFaces(
          webcamRef.current.video,
          new faceapi.TinyFaceDetectorOptions()
        )

        // No face
        if (detections.length === 0) {

          setFaceStatus("❌ No Face Detected")

        }

        // Multiple faces
        else if (detections.length > 1) {

          setFaceStatus("⚠ Multiple Faces Detected")

        }

        // Single face
        else {

          setFaceStatus("✅ Candidate Verified")

        }

      }

    }, 3000)

    return () => clearInterval(interval)

  }, [])

  // Tab Switching Detection
  useEffect(() => {

    const handleVisibility = () => {

      if (document.hidden) {

        setTabSwitches((prev) => prev + 1)

      }

    }

    document.addEventListener(
      "visibilitychange",
      handleVisibility
    )

    return () => {

      document.removeEventListener(
        "visibilitychange",
        handleVisibility
      )

    }

  }, [])

  return (

    <div className="min-h-screen bg-slate-950 text-white p-4 sm:p-6 lg:p-10 overflow-x-hidden">
      <div className="max-w-7xl mx-auto">

      <h1 className="text-3xl md:text-5xl font-bold">
        AI Proctoring System
      </h1>

      <p className="mt-4 text-slate-400">
        Smart anti-cheating monitoring using AI
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 mt-10 lg:mt-12">

        {/* Webcam */}
        <div className="bg-slate-900 p-5 md:p-8 rounded-3xl responsive-card">

          <h2 className="text-2xl md:text-3xl font-bold">
            Live Camera
          </h2>

          <div className="mt-8 rounded-3xl overflow-hidden">

            <Webcam
              ref={webcamRef}
              audio={false}
              screenshotFormat="image/jpeg"
              className="w-full rounded-3xl"
            />

          </div>

        </div>

        {/* AI Status */}
        <div className="space-y-8">

          <div className="bg-slate-900 p-5 md:p-8 rounded-3xl responsive-card">

            <h2 className="text-2xl md:text-3xl font-bold">
              AI Monitoring Status
            </h2>

            <div className="mt-6 md:mt-8 bg-slate-800 p-5 md:p-6 rounded-2xl text-lg md:text-2xl break-words">

              {faceStatus}

            </div>

          </div>

          <div className="bg-slate-900 p-5 md:p-8 rounded-3xl responsive-card">

            <h2 className="text-2xl md:text-3xl font-bold">
              Violations
            </h2>

            <div className="mt-6 md:mt-8 bg-slate-800 p-5 md:p-6 rounded-2xl flex justify-between gap-4">

              <span>Tab Switching</span>

              <span className="text-red-400 font-bold">
                {tabSwitches}
              </span>

            </div>

          </div>

          <div className="bg-slate-900 p-5 md:p-8 rounded-3xl responsive-card">

            <h2 className="text-2xl md:text-3xl font-bold">
              AI Logs
            </h2>

            <div className="mt-8 space-y-4">

              <div className="bg-slate-800 p-4 rounded-2xl">
                Camera monitoring active
              </div>

              <div className="bg-slate-800 p-4 rounded-2xl">
                Face verification running
              </div>

              <div className="bg-slate-800 p-4 rounded-2xl">
                Suspicious activity detection enabled
              </div>

            </div>

          </div>

        </div>

      </div>
      </div>

    </div>

  )
}

export default Proctoring
