import { useEffect, useState } from 'react'
import { Dialog } from 'primereact/dialog'
import { Document, Page, pdfjs } from 'react-pdf'
import 'react-pdf/dist/Page/AnnotationLayer.css'
import 'react-pdf/dist/Page/TextLayer.css'

pdfjs.GlobalWorkerOptions.workerSrc =
  `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`

const baseUrl =
  import.meta.env.VITE_API_URL ||
  'http://localhost:3000'

export default function CvModal({
  candidate,
  onHide,
}) {
  const visible = !!candidate

  const [pdfData, setPdfData] = useState(null)
  const [pages, setPages] = useState(0)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!candidate?.pdf_reference) {
      setPdfData(null)
      return
    }

    const loadPdf = async () => {
      try {
        const response = await fetch(
          `${baseUrl}/api/candidates/${candidate.id}/cv`
        )

        if (!response.ok) {
          throw new Error('Failed to load CV')
        }

        const arrayBuffer =
          await response.arrayBuffer()

        setPdfData(arrayBuffer)
      } catch (err) {
        console.error(err)
        setError(err.message)
      }
    }

    loadPdf()
  }, [candidate])

  return (
    <Dialog
      header={
        candidate
          ? `${candidate.name}'s CV`
          : 'CV'
      }
      visible={visible}
      style={{ width: '70vw' }}
      onHide={onHide}
    >
      {error && <p>{error}</p>}
      {!pdfData && !error && <p>No CV available</p>}
      {pdfData && (
        <Document
          file={pdfData}
          onLoadSuccess={({ numPages }) =>
            setPages(numPages)
          }
        >
          {Array.from(
            { length: pages },
            (_, index) => (
              <Page
                key={index}
                pageNumber={index + 1}
                width={800}
              />
            )
          )}
        </Document>
      )}
    </Dialog>
  )
}