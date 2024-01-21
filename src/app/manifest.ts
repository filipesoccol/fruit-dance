import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: 'fruit.dance - Fruit Fusion Game',
        short_name: '🥭.💃🏻',
        description: "Fruit Fusion Game for your Browser or Mobile! Combine Colorful Fruits and Score Points. It`s Free and Addictive - Enjoy the Daily Puzzle.",
        start_url: '/',
        display: 'standalone',
        background_color: '#ffffd1',
        theme_color: '#ffffd1',
        icons: [
            {
                src: '/favicon.ico',
                sizes: 'any',
                type: 'image/x-icon',
            },
        ],
    }
}