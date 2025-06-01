"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Download, X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from "lucide-react"

interface PdfViewerProps {
  isOpen: boolean
  onClose: () => void
  title: string
  pdfUrl: string
}

export default function PdfViewer({ isOpen, onClose, title, pdfUrl }: PdfViewerProps) {
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [scale, setScale] = useState(1)
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState(false)

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1)
    }
  }

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1)
    }
  }

  const handleZoomIn = () => {
    if (scale < 2) {
      setScale(scale + 0.1)
    }
  }

  const handleZoomOut = () => {
    if (scale > 0.5) {
      setScale(scale - 0.1)
    }
  }

  // For demo purposes, we're using an iframe to display the PDF
  // In a production app, you might want to use a library like react-pdf
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl h-[80vh] p-0 bg-gray-900 border-gray-800 text-white">
        <DialogHeader className="p-4 border-b border-gray-800 flex flex-row items-center justify-between">
          <DialogTitle className="text-xl font-semibold text-white">{title}</DialogTitle>
          <Button variant="ghost" size="icon" onClick={onClose} className="text-gray-400 hover:text-white">
            <X className="h-5 w-5" />
          </Button>
        </DialogHeader>

        <div className="flex-1 overflow-hidden relative h-full">
          {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-900">
              <div className="flex flex-col items-center">
                <div className="animate-spin h-8 w-8 border-4 border-blue-500 border-t-transparent rounded-full mb-4"></div>
                <p className="text-gray-300">Loading PDF...</p>
              </div>
            </div>
          )}
          {loadError && (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-900">
              <div className="flex flex-col items-center text-center p-6">
                <X className="h-12 w-12 text-red-500 mb-4" />
                <p className="text-gray-300 mb-2">Failed to load PDF</p>
                <p className="text-gray-400 text-sm mb-4">The document could not be loaded. Please try again later.</p>
                <Button
                  onClick={() => {
                    setLoadError(false)
                    setIsLoading(true)
                  }}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  Retry
                </Button>
              </div>
            </div>
          )}
          <iframe
            src={`${pdfUrl}#page=${currentPage}&zoom=${scale * 100}`}
            className="w-full h-[calc(80vh-8rem)] bg-white"
            title={title}
            onLoad={() => setIsLoading(false)}
            onError={() => {
              setIsLoading(false)
              setLoadError(true)
            }}
          />
        </div>

        <DialogFooter className="p-3 border-t border-gray-800 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={handleZoomOut}
              className="border-gray-700 text-gray-300 hover:bg-gray-800"
            >
              <ZoomOut className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={handleZoomIn}
              className="border-gray-700 text-gray-300 hover:bg-gray-800"
            >
              <ZoomIn className="h-4 w-4" />
            </Button>
            <span className="text-sm text-gray-400">{Math.round(scale * 100)}%</span>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={handlePrevPage}
              disabled={currentPage <= 1}
              className="border-gray-700 text-gray-300 hover:bg-gray-800"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span className="text-sm text-gray-400">
              Page {currentPage} of {totalPages}
            </span>
            <Button
              variant="outline"
              size="icon"
              onClick={handleNextPage}
              disabled={currentPage >= totalPages}
              className="border-gray-700 text-gray-300 hover:bg-gray-800"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          <Button
            variant="outline"
            className="border-gray-700 text-blue-400 hover:bg-blue-600 hover:text-white hover:border-blue-600"
            onClick={() => {
              // Create a temporary anchor element to trigger download
              const link = document.createElement("a")
              link.href = pdfUrl
              link.download = `${title.replace(/\s+/g, "_")}.pdf`
              link.target = "_blank"
              document.body.appendChild(link)
              link.click()
              document.body.removeChild(link)
            }}
          >
            <Download className="h-4 w-4 mr-1" />
            Download PDF
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
