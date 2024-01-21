import { MetadataRoute } from 'next'
import nextConfig from '../../next.config'

export default function sitemap(): MetadataRoute.Sitemap {
    if (!nextConfig.i18n) throw new Error('i18n is not configured');
    return [
        {
            url: 'https://fruit.dance/',
            lastModified: new Date(),
        }
    ]
        .concat(nextConfig.i18n.locales.map(l => {
            return {
                url: `https://fruit.dance/${l}`,
                lastModified: new Date(),
            }
        }))
        .concat(nextConfig.i18n.locales.map(l => {
            return {
                url: `https://fruit.dance/${l}/privacy`,
                lastModified: new Date(),
            }
        }))
}