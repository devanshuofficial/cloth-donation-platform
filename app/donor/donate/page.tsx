"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { toast } from "@/hooks/use-toast"

export default function NewDonationPage() {
  const [formData, setFormData] = useState({
    type: "",
    size: "",
    condition: "",
    description: "",
    image: null as File | null,
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target
    setFormData((prev) => ({ ...prev, [id]: value }))
  }

  const handleSelectChange = (id: string, value: string) => {
    setFormData((prev) => ({ ...prev, [id]: value }))
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData((prev) => ({ ...prev, image: e.target.files![0] }))
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you would typically send formData to your backend API
    console.log("Donation submitted:", formData)
    toast({
      title: "Donation Submitted!",
      description: "Your item is now pending AI verification.",
    })
    // Reset form
    setFormData({
      type: "",
      size: "",
      condition: "",
      description: "",
      image: null,
    })
    // Clear file input manually if needed
    const fileInput = document.getElementById("image") as HTMLInputElement
    if (fileInput) {
      fileInput.value = ""
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">New Cloth Donation</h1>
      <Card>
        <CardHeader>
          <CardTitle>Upload Cloth Details</CardTitle>
          <CardDescription>Provide information about the clothes you wish to donate.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="grid gap-6">
            <div className="grid gap-2">
              <Label htmlFor="type">Cloth Type</Label>
              <Select onValueChange={(value) => handleSelectChange("type", value)} value={formData.type}>
                <SelectTrigger id="type">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="shirt">Shirt</SelectItem>
                  <SelectItem value="pants">Pants</SelectItem>
                  <SelectItem value="dress">Dress</SelectItem>
                  <SelectItem value="jacket">Jacket</SelectItem>
                  <SelectItem value="shoes">Shoes</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="size">Size</Label>
              <Select onValueChange={(value) => handleSelectChange("size", value)} value={formData.size}>
                <SelectTrigger id="size">
                  <SelectValue placeholder="Select size" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="xs">XS</SelectItem>
                  <SelectItem value="s">S</SelectItem>
                  <SelectItem value="m">M</SelectItem>
                  <SelectItem value="l">L</SelectItem>
                  <SelectItem value="xl">XL</SelectItem>
                  <SelectItem value="xxl">XXL</SelectItem>
                  <SelectItem value="kids">Kids</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="condition">Condition</Label>
              <Select onValueChange={(value) => handleSelectChange("condition", value)} value={formData.condition}>
                <SelectTrigger id="condition">
                  <SelectValue placeholder="Select condition" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="new">New with tags</SelectItem>
                  <SelectItem value="excellent">Excellent (like new)</SelectItem>
                  <SelectItem value="good">Good (minor wear)</SelectItem>
                  <SelectItem value="fair">Fair (visible wear, no major damage)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="e.g., Blue denim jeans, slightly faded, no tears."
                value={formData.description}
                onChange={handleChange}
                rows={4}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="image">Upload Image</Label>
              <Input id="image" type="file" accept="image/*" onChange={handleFileChange} />
              {formData.image && <p className="text-sm text-muted-foreground">Selected: {formData.image.name}</p>}
            </div>
            <Button type="submit" className="bg-emerald-500 hover:bg-emerald-600 text-white">
              Submit Donation
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
