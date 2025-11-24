import { Tv, Smartphone, Tablet, Monitor } from "lucide-react"

const devices = [
  { icon: Tv, name: "Smart TV" },
  { icon: Monitor, name: "Ordinateur" },
  { icon: Tablet, name: "Tablette" },
  { icon: Smartphone, name: "Smartphone" },
]

export function Devices() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Sur Toute Application. Sur Tout Appareil.</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {devices.map((device, index) => (
            <div key={index} className="flex flex-col items-center gap-4">
              <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center">
                <device.icon className="w-10 h-10 text-primary" />
              </div>
              <p className="font-semibold">{device.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
