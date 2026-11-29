export const locations = [
  { id: "london", city: "London", label: "London, United Kingdom", coordinates: [-0.1276, 51.5072], offset: [-8, -18], roles: ["ebrd"], studies: [] },
  { id: "astana", city: "Astana", label: "Astana, Kazakhstan", coordinates: [71.4304, 51.1282], offset: [0, -18], roles: ["ebrd"], studies: [] },
  { id: "beijing", city: "Beijing", label: "Beijing, China", coordinates: [116.4074, 39.9042], offset: [10, -14], roles: ["chinaamc", "aiib", "undp"], studies: ["tsinghua"] },
  { id: "shanghai", city: "Shanghai", label: "Shanghai, China", coordinates: [121.4737, 31.2304], offset: [52, 16], roles: ["citi", "msci"], studies: ["fudan"] },
  { id: "geneva", city: "Geneva", label: "Geneva, Switzerland", coordinates: [6.1432, 46.2044], offset: [0, 23], roles: [], studies: ["geneva-masters", "geneva-exchange"] },
  { id: "singapore", city: "Singapore", label: "Singapore", coordinates: [103.8198, 1.3521], offset: [-39, 24], roles: [], studies: ["nus"] },
]


export const footprintExperiences: Partial<Record<string, { organisation: string; department: string }[]>> = {
  geneva: [{ organisation: "ITU Geneva HQ", department: "Strategic Planning and Membership Department" }],
}
