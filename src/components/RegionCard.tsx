import { Card } from "@/components/ui/card"

interface RegionCardProps {
  name: string
  image: string
  description: string
  onClick: () => void
}

const RegionCard = ({ name, image, description, onClick }: RegionCardProps) => {
  return (
    <button type="button" onClick={onClick} className="w-full text-left rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
      <Card className="overflow-hidden transition-transform hover:scale-[1.02]">
      <div className="aspect-video relative">
        <img 
          src={image} 
          alt={name}
          loading="lazy"
          className="object-cover w-full h-full"
        />
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold mb-2">{name}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      </Card>
    </button>
  )
}

export default RegionCard