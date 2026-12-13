import CoreImage
import Foundation
// Emits the QR as an SVG of dark modules on a light ground (one unit per module).
let url = CommandLine.arguments[1]
let f = CIFilter(name: "CIQRCodeGenerator")!
f.setValue(url.data(using: .utf8), forKey: "inputMessage")
f.setValue("M", forKey: "inputCorrectionLevel")
let img = f.outputImage!
let ctx = CIContext()
let w = Int(img.extent.width), h = Int(img.extent.height)
var px = [UInt8](repeating: 0, count: w * h * 4)
ctx.render(img, toBitmap: &px, rowBytes: w * 4, bounds: img.extent, format: .RGBA8, colorSpace: CGColorSpaceCreateDeviceRGB())
var d = ""
for y in 0..<h { for x in 0..<w where px[(y * w + x) * 4] < 128 { d += "M\(x) \(h - 1 - y)h1v1h-1z" } }
print("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 \(w) \(h)\" shape-rendering=\"crispEdges\"><rect width=\"\(w)\" height=\"\(h)\" fill=\"#fff\"/><path fill=\"#0a0a0a\" d=\"\(d)\"/></svg>")
