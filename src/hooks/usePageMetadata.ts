import { useEffect } from 'react'

export function usePageMetadata(title: string, description: string) {
  useEffect(() => {
    const previousTitle = document.title
    const existingDescription = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    )
    const previousDescription = existingDescription?.content
    const descriptionElement = existingDescription ?? document.createElement('meta')

    if (!existingDescription) {
      descriptionElement.name = 'description'
      document.head.appendChild(descriptionElement)
    }

    document.title = title
    descriptionElement.content = description

    return () => {
      document.title = previousTitle
      if (existingDescription && previousDescription !== undefined) {
        descriptionElement.content = previousDescription
      } else {
        descriptionElement.remove()
      }
    }
  }, [title, description])
}
