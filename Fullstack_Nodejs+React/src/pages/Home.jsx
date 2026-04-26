import Navbar from "../components/Navbar"

export default function Home() {
  return (
        <div className="min-h-screen flex flex-col">
            <div className="flex-grow">
                <h1 className="text-gray-500 text-2xl">Home</h1>
            </div>

            <Navbar />
        </div>
    )
}