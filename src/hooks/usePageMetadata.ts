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

    const metaProperties = [
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:type', content: 'website' },
    ]
    const previousProperties = metaProperties.map(({ property, content }) => {
      const element = document.querySelector<HTMLMetaElement>(
        `meta[property="${property}"]`,
      )
      const previousContent = element?.content
      const metaElement = element ?? document.createElement('meta')

      if (!element) {
        metaElement.setAttribute('property', property)
        document.head.appendChild(metaElement)
      }

      metaElement.content = content
      return { element: metaElement, existed: Boolean(element), previousContent }
    })

    return () => {
      document.title = previousTitle
      if (existingDescription && previousDescription !== undefined) {
        descriptionElement.content = previousDescription
      } else {
        descriptionElement.remove()
      }
      previousProperties.forEach(({ element, existed, previousContent }) => {
        if (existed && previousContent !== undefined) {
          element.content = previousContent
        } else {
          element.remove()
        }
      })
    }
  }, [title, description])
}
