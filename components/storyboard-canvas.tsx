"use client"

import { useState, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Type, TableIcon, Circle, Square, Triangle, Star, Copy, Trash2, Maximize2, Plus, Minus, Edit, Eye, Hand, ArrowRight, StickyNote, Map, Database, Upload, BarChart3 } from "lucide-react"

interface TableData {
  rows: number
  cols: number
  cells: Record<string, string>
}

interface CanvasElement {
  id: string
  type: "text" | "table" | "shape" | "line" | "map"
  x: number
  y: number
  width: number
  height: number
  content: string
  tableData?: TableData
  shapeType?: "circle" | "square" | "triangle" | "star" | "sticky"
  textColor?: string
  fontSize?: number
  isEditMode?: boolean
  fromId?: string
  toId?: string
  lineColor?: string
  lineThickness?: number
  mapData?: any
}

export function StoryboardCanvas() {
  const [elements, setElements] = useState<CanvasElement[]>([])
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [isResizing, setIsResizing] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const [shapeMenuOpen, setShapeMenuOpen] = useState(false)
  const [dataMenuOpen, setDataMenuOpen] = useState(false)
  const [toolMode, setToolMode] = useState<"mouse" | "line" | "hand" | null>(null)
  const [lineStart, setLineStart] = useState<string | null>(null)
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [lineColor, setLineColor] = useState("#00d9ff")
  const [lineThickness, setLineThickness] = useState(2)
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 })
  const [isPanning, setIsPanning] = useState(false)
  const [panStart, setPanStart] = useState({ x: 0, y: 0 })
  const [zoom, setZoom] = useState(1)
  const canvasRef = useRef<HTMLDivElement>(null)

  const addElement = (type: "text" | "table" | "shape", shapeType?: "circle" | "square" | "triangle" | "star" | "sticky") => {
    const canvasRect = canvasRef.current?.getBoundingClientRect()
    const centerX = canvasRect ? (canvasRect.width / 2 - 150) : 300
    const centerY = canvasRect ? (canvasRect.height / 2 - 50) : 200
    
    const newElement: CanvasElement = {
      id: Date.now().toString(),
      type,
      x: centerX,
      y: centerY,
      width: type === "table" ? 600 : type === "text" ? 300 : 200,
      height: type === "table" ? 400 : type === "text" ? 100 : 200,
      content: "",
      tableData: type === "table" ? { rows: 10, cols: 10, cells: {} } : undefined,
      shapeType: type === "shape" ? shapeType || "circle" : undefined,
      textColor: "#ffffff",
      fontSize: 16,
      isEditMode: false,
    }
    setElements([...elements, newElement])
    setSelectedId(newElement.id)
  }

  const updateElement = (id: string, updates: Partial<CanvasElement>) => {
    setElements(elements.map((el) => (el.id === id ? { ...el, ...updates } : el)))
  }

  const deleteElement = (id: string) => {
    setElements(elements.filter((el) => el.id !== id))
    setSelectedId(null)
  }

  const duplicateElement = (id: string) => {
    const element = elements.find((el) => el.id === id)
    if (element) {
      setElements([...elements, { ...element, id: Date.now().toString(), x: element.x + 30, y: element.y + 30 }])
    }
  }

  const addMapElement = async () => {
    const canvasRect = canvasRef.current?.getBoundingClientRect()
    const centerX = canvasRect ? (canvasRect.width / 2 - 400) : 300
    const centerY = canvasRect ? (canvasRect.height / 2 - 300) : 200
    const newElement: CanvasElement = {
      id: Date.now().toString(),
      type: "map",
      x: centerX,
      y: centerY,
      width: 800,
      height: 600,
      content: "",
      mapData: { mode: 'regional' },
    }
    setElements([...elements, newElement])
    setSelectedId(newElement.id)
    setDataMenuOpen(false)
  }

  const handleMouseDown = (id: string, e: React.MouseEvent, isResize?: boolean) => {
    if (toolMode === "line") {
      e.stopPropagation()
      if (!lineStart) {
        setLineStart(id)
      } else if (lineStart !== id) {
        const newLine: CanvasElement = {
          id: Date.now().toString(),
          type: "line",
          x: 0,
          y: 0,
          width: 0,
          height: 0,
          content: "",
          fromId: lineStart,
          toId: id,
          lineColor,
          lineThickness,
        }
        setElements([...elements, newLine])
        setLineStart(null)
        setHoveredId(null)
      }
      return
    }
    if (toolMode === "hand") return
    e.stopPropagation()
    setSelectedId(id)
    if (isResize) {
      setIsResizing(true)
      setDragStart({ x: e.clientX, y: e.clientY })
    } else if (toolMode === "mouse") {
      setIsDragging(true)
      setDragStart({ x: e.clientX, y: e.clientY })
    }
  }

  const handleCanvasMouseDown = (e: React.MouseEvent) => {
    if (toolMode === "hand") {
      setIsPanning(true)
      setPanStart({ x: e.clientX - panOffset.x, y: e.clientY - panOffset.y })
    } else if (toolMode === "line") {
      setLineStart(null)
    } else {
      setSelectedId(null)
    }
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isPanning) {
      setPanOffset({ x: e.clientX - panStart.x, y: e.clientY - panStart.y })
      return
    }
    if (!selectedId || !canvasRef.current || toolMode !== "mouse") return
    const element = elements.find(el => el.id === selectedId)
    if (!element) return
    
    const deltaX = e.clientX - dragStart.x
    const deltaY = e.clientY - dragStart.y
    
    if (isDragging) {
      updateElement(selectedId, {
        x: Math.max(0, element.x + deltaX),
        y: Math.max(0, element.y + deltaY),
      })
    } else if (isResizing) {
      updateElement(selectedId, {
        width: Math.max(50, element.width + deltaX),
        height: Math.max(50, element.height + deltaY),
      })
    }
    setDragStart({ x: e.clientX, y: e.clientY })
  }

  const handleMouseUp = () => {
    setIsDragging(false)
    setIsResizing(false)
    if (isPanning) {
      setIsPanning(false)
    }
  }

  const updateTableCell = (elementId: string, row: number, col: number, value: string) => {
    const element = elements.find(el => el.id === elementId)
    if (element?.tableData) {
      const newCells = { ...element.tableData.cells, [`${row}-${col}`]: value }
      updateElement(elementId, { tableData: { ...element.tableData, cells: newCells } })
    }
  }

  const renderElement = (element: CanvasElement) => {
    const isHovered = hoveredId === element.id && toolMode === "line"
    const isLineStart = lineStart === element.id
    const baseStyle = {
      position: "absolute" as const,
      left: `${element.x}px`,
      top: `${element.y}px`,
      width: `${element.width}px`,
      height: `${element.height}px`,
      border: selectedId === element.id ? "2px solid #00d9ff" : (toolMode === "mouse" ? "1px solid #404040" : "none"),
      boxShadow: isHovered ? "0 0 20px 4px rgba(0, 217, 255, 0.6)" : isLineStart ? "0 0 20px 4px rgba(0, 255, 0, 0.6)" : "none",
    }

    const className = "bg-neutral-800/80 backdrop-blur-sm rounded-lg"

    switch (element.type) {
      case "text":
        return (
          <div key={element.id} style={baseStyle} className={`${className} p-4 cursor-pointer`} onMouseDown={(e) => handleMouseDown(element.id, e)} onMouseEnter={() => toolMode === "line" && setHoveredId(element.id)} onMouseLeave={() => toolMode === "line" && setHoveredId(null)}>
            <Textarea
              value={element.content}
              onChange={(e) => updateElement(element.id, { content: e.target.value })}
              onClick={(e) => e.stopPropagation()}
              onMouseDown={(e) => e.stopPropagation()}
              placeholder="Label"
              readOnly={toolMode === "mouse"}
              style={{ color: element.textColor, fontSize: `${element.fontSize}px` }}
              className="w-full h-full bg-transparent border-0 text-neutral-200 resize-none focus:outline-none placeholder:text-neutral-600 disabled:opacity-100"
            />
            {selectedId === element.id && <div className="absolute bottom-0 right-0 w-4 h-4 bg-cyan-400 cursor-nwse-resize" onMouseDown={(e) => handleMouseDown(element.id, e, true)} />}
          </div>
        )
      case "table":
        const filledCols = Array.from({ length: element.tableData!.cols }).map((_, i) => {
          const hasData = Array.from({ length: element.tableData!.rows }).some((_, row) => {
            const cellValue = element.tableData!.cells[`${row + 1}-${i + 1}`]
            return cellValue && cellValue.trim() !== ''
          })
          return hasData ? i : -1
        }).filter(i => i >= 0)

        const viewStyle = !element.isEditMode && filledCols.length > 0 ? {
          ...baseStyle,
          width: 'auto',
          height: 'auto',
        } : baseStyle
        
        return (
          <div key={element.id} style={element.isEditMode ? baseStyle : viewStyle} className={`${className} p-2 overflow-auto cursor-pointer`} onMouseDown={(e) => handleMouseDown(element.id, e)} onMouseEnter={() => toolMode === "line" && setHoveredId(element.id)} onMouseLeave={() => toolMode === "line" && setHoveredId(null)}>
            {element.isEditMode ? (
              <table className="w-full border-collapse">
                <thead>
                  <tr>
                    <th className="border border-neutral-600 bg-neutral-700 p-1 text-xs text-neutral-300 w-8">#</th>
                    {Array.from({ length: element.tableData!.cols }).map((_, i) => (
                      <th key={i} className="border border-neutral-600 bg-neutral-700 p-1 text-xs text-neutral-300">
                        {String.fromCharCode(65 + i)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {Array.from({ length: element.tableData!.rows }).map((_, row) => (
                    <tr key={row}>
                      <td className="border border-neutral-600 bg-neutral-700 p-1 text-xs text-neutral-300 text-center">{row + 1}</td>
                      {Array.from({ length: element.tableData!.cols }).map((_, col) => {
                        const cellKey = `${row + 1}-${col + 1}`
                        const cellValue = element.tableData!.cells[cellKey] || ''
                        return (
                          <td key={col} className="border border-neutral-600 p-0">
                            <Input
                              value={cellValue}
                              onChange={(e) => updateTableCell(element.id, row + 1, col + 1, e.target.value)}
                              onClick={(e) => e.stopPropagation()}
                              onMouseDown={(e) => e.stopPropagation()}
                              className="border-0 bg-transparent text-xs h-6 px-1 text-neutral-200 focus:bg-neutral-700 focus:outline-none"
                            />
                          </td>
                        )
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : filledCols.length > 0 ? (
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-neutral-600">
                    {filledCols.map((colIdx) => {
                      const headerValue = element.tableData!.cells[`1-${colIdx + 1}`] || `Col ${colIdx + 1}`
                      return (
                        <th key={colIdx} className="p-2 text-left text-xs text-neutral-300 font-semibold">
                          {headerValue}
                        </th>
                      )
                    })}
                  </tr>
                </thead>
                <tbody>
                  {Array.from({ length: element.tableData!.rows - 1 }).map((_, row) => {
                    const hasData = filledCols.some(colIdx => {
                      const cellValue = element.tableData!.cells[`${row + 2}-${colIdx + 1}`]
                      return cellValue && cellValue.trim() !== ''
                    })
                    if (!hasData) return null
                    return (
                      <tr key={row} className="border-b border-neutral-700">
                        {filledCols.map((colIdx) => {
                          const cellKey = `${row + 2}-${colIdx + 1}`
                          const cellValue = element.tableData!.cells[cellKey] || ''
                          return (
                            <td key={colIdx} className="p-2 text-xs text-neutral-200">
                              {cellValue}
                            </td>
                          )
                        })}
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            ) : (
              <div className="flex items-center justify-center h-full text-neutral-500 text-sm">No data</div>
            )}
            {selectedId === element.id && element.isEditMode && <div className="absolute bottom-0 right-0 w-4 h-4 bg-cyan-400 cursor-nwse-resize" onMouseDown={(e) => handleMouseDown(element.id, e, true)} />}
          </div>
        )
      case "line":
        return null
      case "shape":
        const shapeStyle = { color: element.textColor || "#ffffff", fontSize: `${element.fontSize || 16}px`, wordWrap: "break-word" as const }
        
        if (element.shapeType === "circle") {
          return (
            <div key={element.id} style={{...baseStyle, background: "rgba(168, 85, 247, 0.2)"}} className={`relative rounded-full border-2 border-purple-500 cursor-pointer`} onMouseDown={(e) => handleMouseDown(element.id, e)} onMouseEnter={() => toolMode === "line" && setHoveredId(element.id)} onMouseLeave={() => toolMode === "line" && setHoveredId(null)}>
              <Textarea value={element.content} onChange={(e) => updateElement(element.id, { content: e.target.value })} onClick={(e) => e.stopPropagation()} onMouseDown={(e) => e.stopPropagation()} placeholder="Text" readOnly={toolMode === "mouse"} style={shapeStyle} className="w-full h-full bg-transparent border-0 text-center font-semibold resize-none focus:outline-none placeholder:text-neutral-600 disabled:opacity-100 p-4" />
              {selectedId === element.id && <div className="absolute bottom-0 right-0 w-4 h-4 bg-cyan-400 rounded-full cursor-nwse-resize" onMouseDown={(e) => handleMouseDown(element.id, e, true)} />}
            </div>
          )
        } else if (element.shapeType === "square") {
          return (
            <div key={element.id} style={{...baseStyle, background: "rgba(168, 85, 247, 0.2)"}} className={`relative border-2 border-purple-500 cursor-pointer`} onMouseDown={(e) => handleMouseDown(element.id, e)} onMouseEnter={() => toolMode === "line" && setHoveredId(element.id)} onMouseLeave={() => toolMode === "line" && setHoveredId(null)}>
              <Textarea value={element.content} onChange={(e) => updateElement(element.id, { content: e.target.value })} onClick={(e) => e.stopPropagation()} onMouseDown={(e) => e.stopPropagation()} placeholder="Text" readOnly={toolMode === "mouse"} style={shapeStyle} className="w-full h-full bg-transparent border-0 text-center font-semibold resize-none focus:outline-none placeholder:text-neutral-600 disabled:opacity-100 p-4" />
              {selectedId === element.id && <div className="absolute bottom-0 right-0 w-4 h-4 bg-cyan-400 cursor-nwse-resize" onMouseDown={(e) => handleMouseDown(element.id, e, true)} />}
            </div>
          )
        } else if (element.shapeType === "triangle") {
          return (
            <div key={element.id} style={baseStyle} className={`relative cursor-pointer`} onMouseDown={(e) => handleMouseDown(element.id, e)} onMouseEnter={() => toolMode === "line" && setHoveredId(element.id)} onMouseLeave={() => toolMode === "line" && setHoveredId(null)}>
              <div className="absolute inset-0" style={{ clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)", background: "rgba(168, 85, 247, 0.3)", border: "2px solid rgb(168, 85, 247)" }} />
              <div className="absolute inset-0 flex items-center justify-center pt-12">
                <Textarea value={element.content} onChange={(e) => updateElement(element.id, { content: e.target.value })} onClick={(e) => e.stopPropagation()} onMouseDown={(e) => e.stopPropagation()} placeholder="Text" readOnly={toolMode === "mouse"} style={shapeStyle} className="bg-transparent border-0 text-center font-semibold w-3/4 resize-none focus:outline-none placeholder:text-neutral-600 disabled:opacity-100" />
              </div>
              {selectedId === element.id && <div className="absolute bottom-0 right-0 w-4 h-4 bg-cyan-400 cursor-nwse-resize" onMouseDown={(e) => handleMouseDown(element.id, e, true)} />}
            </div>
          )
        } else if (element.shapeType === "star") {
          return (
            <div key={element.id} style={baseStyle} className={`relative cursor-pointer`} onMouseDown={(e) => handleMouseDown(element.id, e)} onMouseEnter={() => toolMode === "line" && setHoveredId(element.id)} onMouseLeave={() => toolMode === "line" && setHoveredId(null)}>
              <Star className="absolute inset-0 w-full h-full text-purple-500" fill="rgba(168, 85, 247, 0.3)" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Textarea value={element.content} onChange={(e) => updateElement(element.id, { content: e.target.value })} onClick={(e) => e.stopPropagation()} onMouseDown={(e) => e.stopPropagation()} placeholder="Text" readOnly={toolMode === "mouse"} style={shapeStyle} className="bg-transparent border-0 text-center font-semibold w-2/3 resize-none focus:outline-none placeholder:text-neutral-600 disabled:opacity-100" />
              </div>
              {selectedId === element.id && <div className="absolute bottom-0 right-0 w-4 h-4 bg-cyan-400 cursor-nwse-resize" onMouseDown={(e) => handleMouseDown(element.id, e, true)} />}
            </div>
          )
        } else if (element.shapeType === "sticky") {
          return (
            <div key={element.id} style={{...baseStyle, background: "linear-gradient(135deg, rgba(255, 235, 59, 0.3) 0%, rgba(255, 235, 59, 0.3) 85%, rgba(200, 180, 40, 0.5) 85%, rgba(200, 180, 40, 0.5) 100%)"}} className={`relative border-2 border-yellow-400 cursor-pointer overflow-hidden`} onMouseDown={(e) => handleMouseDown(element.id, e)} onMouseEnter={() => toolMode === "line" && setHoveredId(element.id)} onMouseLeave={() => toolMode === "line" && setHoveredId(null)}>
              <div className="absolute top-0 right-0 w-8 h-8 bg-yellow-300/40" style={{ clipPath: "polygon(100% 0, 0 0, 100% 100%)" }} />
              <Textarea value={element.content} onChange={(e) => updateElement(element.id, { content: e.target.value })} onClick={(e) => e.stopPropagation()} onMouseDown={(e) => e.stopPropagation()} placeholder="Note" readOnly={toolMode === "mouse"} style={shapeStyle} className="w-full h-full bg-transparent border-0 text-left font-normal resize-none focus:outline-none placeholder:text-neutral-600 disabled:opacity-100 p-4" />
              {selectedId === element.id && <div className="absolute bottom-0 right-0 w-4 h-4 bg-cyan-400 cursor-nwse-resize" onMouseDown={(e) => handleMouseDown(element.id, e, true)} />}
            </div>
          )
        }
        return null
      case "pen":
        return null
      case "map":
        return (
          <div key={element.id} style={baseStyle} className={`${className} cursor-pointer overflow-hidden`} onMouseDown={(e) => handleMouseDown(element.id, e)} onMouseEnter={() => toolMode === "line" && setHoveredId(element.id)} onMouseLeave={() => toolMode === "line" && setHoveredId(null)}>
            <div className="flex items-center justify-between p-2 border-b border-neutral-700/50 bg-neutral-800/50 relative">
              {selectedId === element.id && (
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    deleteElement(element.id)
                  }}
                  className="absolute -top-2 -right-2 z-50 p-1.5 bg-red-500/90 hover:bg-red-600 text-white rounded-md transition-colors shadow-lg"
                  title="Delete Map"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              )}
              <div className="flex gap-1 bg-neutral-800 rounded p-0.5">
                <button onClick={(e) => { e.stopPropagation(); updateElement(element.id, { mapData: { mode: 'regional', state: '' } }) }} className={`px-2 py-1 text-[10px] font-medium rounded transition-all ${element.mapData?.mode === 'regional' ? 'bg-orange-500 text-white' : 'text-neutral-400'}`}>Regional</button>
                <button onClick={(e) => { e.stopPropagation(); updateElement(element.id, { mapData: { mode: 'state', state: '' } }) }} className={`px-2 py-1 text-[10px] font-medium rounded transition-all ${element.mapData?.mode === 'state' ? 'bg-orange-500 text-white' : 'text-neutral-400'}`}>All States</button>
              </div>
              {element.mapData?.mode === 'state' && (
                <select onClick={(e) => e.stopPropagation()} onChange={(e) => { e.stopPropagation(); updateElement(element.id, { mapData: { ...element.mapData, state: e.target.value } }) }} value={element.mapData?.state || ''} className="text-[10px] bg-neutral-800 text-neutral-300 border border-neutral-700 rounded px-2 py-1">
                  <option value="">All States</option>
                  <option value="IN-AN">Andaman & Nicobar</option>
                  <option value="IN-AP">Andhra Pradesh</option>
                  <option value="IN-AR">Arunachal Pradesh</option>
                  <option value="IN-AS">Assam</option>
                  <option value="IN-BR">Bihar</option>
                  <option value="IN-CH">Chandigarh</option>
                  <option value="IN-CT">Chhattisgarh</option>
                  <option value="IN-DL">Delhi</option>
                  <option value="IN-GA">Goa</option>
                  <option value="IN-GJ">Gujarat</option>
                  <option value="IN-HR">Haryana</option>
                  <option value="IN-HP">Himachal Pradesh</option>
                  <option value="IN-JK">Jammu & Kashmir</option>
                  <option value="IN-JH">Jharkhand</option>
                  <option value="IN-KA">Karnataka</option>
                  <option value="IN-KL">Kerala</option>
                  <option value="IN-LA">Ladakh</option>
                  <option value="IN-LD">Lakshadweep</option>
                  <option value="IN-MP">Madhya Pradesh</option>
                  <option value="IN-MH">Maharashtra</option>
                  <option value="IN-MN">Manipur</option>
                  <option value="IN-ML">Meghalaya</option>
                  <option value="IN-MZ">Mizoram</option>
                  <option value="IN-NL">Nagaland</option>
                  <option value="IN-OR">Odisha</option>
                  <option value="IN-PY">Puducherry</option>
                  <option value="IN-PB">Punjab</option>
                  <option value="IN-RJ">Rajasthan</option>
                  <option value="IN-SK">Sikkim</option>
                  <option value="IN-TN">Tamil Nadu</option>
                  <option value="IN-TG">Telangana</option>
                  <option value="IN-TR">Tripura</option>
                  <option value="IN-UP">Uttar Pradesh</option>
                  <option value="IN-UT">Uttarakhand</option>
                  <option value="IN-WB">West Bengal</option>
                </select>
              )}
            </div>
            <div className="w-full h-[calc(100%-40px)] p-2">
              <iframe src={`/map-embed?mode=${element.mapData?.mode || 'regional'}&state=${element.mapData?.state || ''}`} className="w-full h-full border-0" />
            </div>
            {selectedId === element.id && <div className="absolute bottom-0 right-0 w-4 h-4 bg-cyan-400 cursor-nwse-resize" onMouseDown={(e) => handleMouseDown(element.id, e, true)} />}
          </div>
        )
    }
  }

  const selectedElement = elements.find(e => e.id === selectedId)

  return (
    <Card className="bg-neutral-800 border-neutral-700 h-full flex flex-col">
      <CardContent className="flex-1 overflow-hidden p-0 flex relative">
        <div 
          ref={canvasRef} 
          className="flex-1 bg-neutral-900 relative overflow-auto" 
          onMouseMove={handleMouseMove} 
          onMouseUp={handleMouseUp} 
          onMouseLeave={handleMouseUp}
          onMouseDown={handleCanvasMouseDown}
        >
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(#404040 1px, transparent 1px), linear-gradient(90deg, #404040 1px, transparent 1px)', backgroundSize: '50px 50px' }} />
          <div style={{ transform: `translate(${panOffset.x}px, ${panOffset.y}px) scale(${zoom})`, transformOrigin: '0 0', width: '100%', height: '100%', position: 'relative' }}>
            {elements.length === 0 && <div className="absolute inset-0 flex items-center justify-center"><div className="text-center"><Maximize2 className="w-16 h-16 text-neutral-700 mx-auto mb-4" /><p className="text-neutral-500 text-lg">Click elements on the right to start designing</p></div></div>}
            {elements.map(renderElement)}
            <svg className="absolute inset-0 pointer-events-none" style={{ width: '100%', height: '100%', zIndex: 0 }}>
              {elements.filter(el => el.type === "line").map(element => {
                const fromEl = elements.find(el => el.id === element.fromId)
                const toEl = elements.find(el => el.id === element.toId)
                if (!fromEl || !toEl) return null
                
                const fromCenterX = fromEl.x + fromEl.width / 2
                const fromCenterY = fromEl.y + fromEl.height / 2
                const toCenterX = toEl.x + toEl.width / 2
                const toCenterY = toEl.y + toEl.height / 2
                
                const angle = Math.atan2(toCenterY - fromCenterY, toCenterX - fromCenterX)
                const fromRadius = Math.sqrt(fromEl.width ** 2 + fromEl.height ** 2) / 2
                const toRadius = Math.sqrt(toEl.width ** 2 + toEl.height ** 2) / 2
                
                const x1 = fromCenterX + Math.cos(angle) * fromRadius
                const y1 = fromCenterY + Math.sin(angle) * fromRadius
                const x2 = toCenterX - Math.cos(angle) * toRadius
                const y2 = toCenterY - Math.sin(angle) * toRadius
                
                const midX = (x1 + x2) / 2
                const midY = (y1 + y2) / 2
                const dx = x2 - x1
                const dy = y2 - y1
                const offset = Math.abs(dx) * 0.3
                const controlX = midX + (dy > 0 ? offset : -offset)
                const controlY = midY
                const path = `M ${x1} ${y1} Q ${controlX} ${controlY} ${x2} ${y2}`
                return (
                  <g key={element.id}>
                    <defs>
                      <marker id={`arrow-${element.id}`} markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                        <polygon points="0 0, 10 3, 0 6" fill={element.lineColor || "#00d9ff"} />
                      </marker>
                    </defs>
                    <path
                      d={path}
                      fill="none"
                      stroke={element.lineColor || "#00d9ff"}
                      strokeWidth={element.lineThickness || 2}
                      markerEnd={`url(#arrow-${element.id})`}
                    />
                  </g>
                )
              })}
            </svg>
          </div>
        </div>

        {selectedElement && (selectedElement.type === "text" || selectedElement.type === "shape") && (
          <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-neutral-900/95 backdrop-blur-xl border border-neutral-700 rounded-xl p-2 flex items-center gap-2 z-20">
            <Button onClick={() => updateElement(selectedId!, { fontSize: Math.max(8, (selectedElement.fontSize || 16) - 2) })} size="icon" className="h-8 w-8 bg-neutral-800 hover:bg-cyan-500/20 border border-neutral-700 rounded-lg">
              <Minus className="w-3 h-3 text-cyan-400" />
            </Button>
            <Button onClick={() => updateElement(selectedId!, { fontSize: Math.min(48, (selectedElement.fontSize || 16) + 2) })} size="icon" className="h-8 w-8 bg-neutral-800 hover:bg-cyan-500/20 border border-neutral-700 rounded-lg">
              <Plus className="w-3 h-3 text-cyan-400" />
            </Button>
            <Input type="color" value={selectedElement.textColor || "#ffffff"} onChange={(e) => updateElement(selectedId!, { textColor: e.target.value })} className="h-8 w-12 p-1 bg-neutral-800 border-neutral-700" />
            <Button onClick={() => duplicateElement(selectedId!)} size="icon" className="h-8 w-8 bg-neutral-800 hover:bg-green-500/20 border border-neutral-700 rounded-lg">
              <Copy className="w-3 h-3 text-green-400" />
            </Button>
            <Button onClick={() => deleteElement(selectedId!)} size="icon" className="h-8 w-8 bg-neutral-800 hover:bg-red-500/20 border border-neutral-700 rounded-lg">
              <Trash2 className="w-3 h-3 text-red-400" />
            </Button>
          </div>
        )}

        {selectedElement && selectedElement.type === "table" && (
          <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-neutral-900/95 backdrop-blur-xl border border-neutral-700 rounded-xl p-2 flex items-center gap-2 z-20">
            <Button onClick={() => updateElement(selectedId!, { isEditMode: !selectedElement.isEditMode })} size="icon" className="h-8 w-8 bg-neutral-800 hover:bg-cyan-500/20 border border-neutral-700 rounded-lg">
              {selectedElement.isEditMode ? <Eye className="w-3 h-3 text-cyan-400" /> : <Edit className="w-3 h-3 text-cyan-400" />}
            </Button>
            {selectedElement.isEditMode && (
              <>
                <Button onClick={() => {
                  const td = selectedElement.tableData!
                  updateElement(selectedId!, { tableData: { ...td, rows: td.rows + 1 } })
                }} size="icon" className="h-8 w-8 bg-neutral-800 hover:bg-green-500/20 border border-neutral-700 rounded-lg">
                  <Plus className="w-3 h-3 text-green-400" />
                </Button>
                <span className="text-xs text-neutral-400">Row</span>
                <Button onClick={() => {
                  const td = selectedElement.tableData!
                  updateElement(selectedId!, { tableData: { ...td, cols: td.cols + 1 } })
                }} size="icon" className="h-8 w-8 bg-neutral-800 hover:bg-green-500/20 border border-neutral-700 rounded-lg">
                  <Plus className="w-3 h-3 text-green-400" />
                </Button>
                <span className="text-xs text-neutral-400">Col</span>
              </>
            )}
            <Button onClick={() => duplicateElement(selectedId!)} size="icon" className="h-8 w-8 bg-neutral-800 hover:bg-green-500/20 border border-neutral-700 rounded-lg">
              <Copy className="w-3 h-3 text-green-400" />
            </Button>
            <Button onClick={() => deleteElement(selectedId!)} size="icon" className="h-8 w-8 bg-neutral-800 hover:bg-red-500/20 border border-neutral-700 rounded-lg">
              <Trash2 className="w-3 h-3 text-red-400" />
            </Button>
          </div>
        )}

        {toolMode === "line" && (
          <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-neutral-900/95 backdrop-blur-xl border border-neutral-700 rounded-xl p-2 flex items-center gap-2 z-20">
            <Input type="color" value={lineColor} onChange={(e) => setLineColor(e.target.value)} className="h-8 w-12 p-1 bg-neutral-800 border-neutral-700" />
            <Button onClick={() => setLineThickness(Math.max(1, lineThickness - 1))} size="icon" className="h-8 w-8 bg-neutral-800 hover:bg-cyan-500/20 border border-neutral-700 rounded-lg">
              <Minus className="w-3 h-3 text-cyan-400" />
            </Button>
            <span className="text-cyan-400 text-sm font-mono w-8 text-center">{lineThickness}</span>
            <Button onClick={() => setLineThickness(Math.min(20, lineThickness + 1))} size="icon" className="h-8 w-8 bg-neutral-800 hover:bg-cyan-500/20 border border-neutral-700 rounded-lg">
              <Plus className="w-3 h-3 text-cyan-400" />
            </Button>
            <span className="text-xs text-neutral-400">{lineStart ? 'Click target' : 'Click start'}</span>
          </div>
        )}

        {toolMode === "hand" && (
          <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-neutral-900/95 backdrop-blur-xl border border-neutral-700 rounded-xl p-2 flex items-center gap-2 z-20">
            <Button onClick={() => setZoom(Math.max(0.5, zoom - 0.1))} size="icon" className="h-8 w-8 bg-neutral-800 hover:bg-cyan-500/20 border border-neutral-700 rounded-lg">
              <Minus className="w-3 h-3 text-cyan-400" />
            </Button>
            <span className="text-cyan-400 text-sm font-mono w-16 text-center">{Math.round(zoom * 100)}%</span>
            <Button onClick={() => setZoom(Math.min(3, zoom + 0.1))} size="icon" className="h-8 w-8 bg-neutral-800 hover:bg-cyan-500/20 border border-neutral-700 rounded-lg">
              <Plus className="w-3 h-3 text-cyan-400" />
            </Button>
            <Button onClick={() => { setZoom(1); setPanOffset({ x: 0, y: 0 }) }} size="icon" className="h-8 w-8 bg-neutral-800 hover:bg-purple-500/20 border border-neutral-700 rounded-lg">
              <Maximize2 className="w-3 h-3 text-purple-400" />
            </Button>
          </div>
        )}

        <div className="absolute left-6 top-1/2 -translate-y-1/2 w-20 bg-neutral-900/95 backdrop-blur-xl border border-neutral-700 rounded-2xl shadow-2xl p-3 space-y-3 z-10">
          <div className="text-center mb-4"><p className="text-[10px] text-neutral-400 font-semibold">DATA</p></div>
          <Button onClick={() => setDataMenuOpen(!dataMenuOpen)} size="icon" className="w-full h-14 bg-neutral-800 hover:bg-green-500/20 border border-neutral-700 hover:border-green-500 rounded-xl flex flex-col gap-1">
            <Database className="w-5 h-5 text-green-400" />
            <span className="text-[9px] text-neutral-400">Data</span>
          </Button>
          {dataMenuOpen && (
            <div className="absolute left-full ml-2 bottom-0 bg-neutral-900/95 backdrop-blur-xl border border-neutral-700 rounded-xl p-2 flex gap-2">
              <Button onClick={addMapElement} size="icon" className="h-12 w-12 bg-neutral-800 hover:bg-blue-500/20 border border-neutral-700 rounded-lg" title="India Map">
                <Map className="w-5 h-5 text-blue-400" />
              </Button>
              <Button onClick={() => { console.log('API Data'); setDataMenuOpen(false) }} size="icon" className="h-12 w-12 bg-neutral-800 hover:bg-cyan-500/20 border border-neutral-700 rounded-lg" title="API Data">
                <Database className="w-5 h-5 text-cyan-400" />
              </Button>
              <Button onClick={() => { console.log('Import CSV/JSON'); setDataMenuOpen(false) }} size="icon" className="h-12 w-12 bg-neutral-800 hover:bg-orange-500/20 border border-neutral-700 rounded-lg" title="Import CSV/JSON">
                <Upload className="w-5 h-5 text-orange-400" />
              </Button>
              <Button onClick={() => { console.log('Create Chart'); setDataMenuOpen(false) }} size="icon" className="h-12 w-12 bg-neutral-800 hover:bg-purple-500/20 border border-neutral-700 rounded-lg" title="Create Chart">
                <BarChart3 className="w-5 h-5 text-purple-400" />
              </Button>
            </div>
          )}
        </div>

        <div className="absolute right-6 top-1/2 -translate-y-1/2 w-20 bg-neutral-900/95 backdrop-blur-xl border border-neutral-700 rounded-2xl shadow-2xl p-3 space-y-3 z-10">
          <div className="text-center mb-4"><p className="text-[10px] text-neutral-400 font-semibold">TOOLS</p></div>
          <Button onClick={() => setToolMode(toolMode === "mouse" ? null : "mouse")} size="icon" className={`w-full h-14 ${toolMode === "mouse" ? 'bg-cyan-500/20' : 'bg-neutral-800'} hover:bg-cyan-500/20 border border-neutral-700 hover:border-cyan-500 rounded-xl flex flex-col gap-1`}>
            <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" /></svg>
            <span className="text-[9px] text-neutral-400">Mouse</span>
          </Button>
          <Button onClick={() => setToolMode(toolMode === "line" ? null : "line")} size="icon" className={`w-full h-14 ${toolMode === "line" ? 'bg-cyan-500/20' : 'bg-neutral-800'} hover:bg-cyan-500/20 border border-neutral-700 hover:border-cyan-500 rounded-xl flex flex-col gap-1`}>
            <ArrowRight className="w-5 h-5 text-cyan-400" />
            <span className="text-[9px] text-neutral-400">Line</span>
          </Button>
          <Button onClick={() => setToolMode(toolMode === "hand" ? null : "hand")} size="icon" className={`w-full h-14 ${toolMode === "hand" ? 'bg-cyan-500/20' : 'bg-neutral-800'} hover:bg-cyan-500/20 border border-neutral-700 hover:border-cyan-500 rounded-xl flex flex-col gap-1`}>
            <Hand className="w-5 h-5 text-cyan-400" />
            <span className="text-[9px] text-neutral-400">Hand</span>
          </Button>
          <Button onClick={() => addElement("text")} size="icon" className="w-full h-14 bg-neutral-800 hover:bg-cyan-500/20 border border-neutral-700 hover:border-cyan-500 rounded-xl flex flex-col gap-1">
            <Type className="w-5 h-5 text-cyan-400" />
            <span className="text-[9px] text-neutral-400">Text</span>
          </Button>
          <Button onClick={() => addElement("table")} size="icon" className="w-full h-14 bg-neutral-800 hover:bg-orange-500/20 border border-neutral-700 hover:border-orange-500 rounded-xl flex flex-col gap-1">
            <TableIcon className="w-5 h-5 text-orange-400" />
            <span className="text-[9px] text-neutral-400">Table</span>
          </Button>
          <div className="relative">
            <Button onClick={() => setShapeMenuOpen(!shapeMenuOpen)} size="icon" className="w-full h-14 bg-neutral-800 hover:bg-purple-500/20 border border-neutral-700 hover:border-purple-500 rounded-xl flex flex-col gap-1">
              <Circle className="w-5 h-5 text-purple-400" />
              <span className="text-[9px] text-neutral-400">Shapes</span>
            </Button>
            {shapeMenuOpen && (
              <div className="absolute right-full mr-2 bottom-0 bg-neutral-900/95 backdrop-blur-xl border border-neutral-700 rounded-xl p-2 flex gap-2">
                <Button onClick={() => { addElement("shape", "circle"); setShapeMenuOpen(false) }} size="icon" className="h-12 w-12 bg-neutral-800 hover:bg-purple-500/20 border border-neutral-700 rounded-lg">
                  <Circle className="w-5 h-5 text-purple-400" />
                </Button>
                <Button onClick={() => { addElement("shape", "square"); setShapeMenuOpen(false) }} size="icon" className="h-12 w-12 bg-neutral-800 hover:bg-purple-500/20 border border-neutral-700 rounded-lg">
                  <Square className="w-5 h-5 text-purple-400" />
                </Button>
                <Button onClick={() => { addElement("shape", "triangle"); setShapeMenuOpen(false) }} size="icon" className="h-12 w-12 bg-neutral-800 hover:bg-purple-500/20 border border-neutral-700 rounded-lg">
                  <Triangle className="w-5 h-5 text-purple-400" />
                </Button>
                <Button onClick={() => { addElement("shape", "star"); setShapeMenuOpen(false) }} size="icon" className="h-12 w-12 bg-neutral-800 hover:bg-purple-500/20 border border-neutral-700 rounded-lg">
                  <Star className="w-5 h-5 text-purple-400" />
                </Button>
                <Button onClick={() => { addElement("shape", "sticky"); setShapeMenuOpen(false) }} size="icon" className="h-12 w-12 bg-neutral-800 hover:bg-yellow-500/20 border border-neutral-700 rounded-lg">
                  <StickyNote className="w-5 h-5 text-yellow-400" />
                </Button>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
