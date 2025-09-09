"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { 
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import { 
  Sparkles, 
  FileText, 
  Image, 
  Download,
  Copy,
  RefreshCw,
  Loader2,
  Eye
} from "lucide-react"
import { toast } from "sonner"

export default function AIToolsPage() {
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedContent, setGeneratedContent] = useState("")
  const [currentTemplate, setCurrentTemplate] = useState("")
  const [prompt, setPrompt] = useState("")

  const templates = [
    {
      id: "medical-brochure",
      name: "Folleto Médico",
      description: "Folletos informativos sobre condiciones médicas",
      category: "Educativo",
      preview: "# Título del Folleto\n\n## Introducción\nInformación médica clara y concisa...\n\n## Síntomas\n- Síntoma 1\n- Síntoma 2\n\n## Tratamiento\nRecomendaciones profesionales..."
    },
    {
      id: "health-article",
      name: "Artículo de Salud",
      description: "Artículos educativos sobre temas de salud",
      category: "Contenido",
      preview: "# Título del Artículo\n\n## Introducción\nContexto médico relevante...\n\n## Desarrollo\nInformación detallada y consejos prácticos..."
    },
    {
      id: "treatment-plan",
      name: "Plan de Tratamiento",
      description: "Planes personalizados de tratamiento",
      category: "Clínico",
      preview: "# Plan de Tratamiento\n\n## Diagnóstico\nDescripción del diagnóstico...\n\n## Objetivos\n- Objetivo 1\n- Objetivo 2\n\n## Protocolo\nPasos del tratamiento..."
    },
    {
      id: "prevention-guide",
      name: "Guía de Prevención",
      description: "Guías preventivas para diferentes condiciones",
      category: "Preventivo",
      preview: "# Guía de Prevención\n\n## Factores de Riesgo\nIdentificación de riesgos...\n\n## Medidas Preventivas\nAcciones recomendadas..."
    }
  ]

  const mockGeneratedContent = {
    "diabetes-prevention": `# Prevención de Diabetes Tipo 2

## ¿Qué es la Diabetes Tipo 2?
La diabetes tipo 2 es una enfermedad crónica que afecta la forma en que el cuerpo procesa el azúcar en la sangre (glucosa). A diferencia de la diabetes tipo 1, en la tipo 2 el cuerpo aún produce insulina, pero no la usa eficazmente.

## Factores de Riesgo
- **Sobrepeso u obesidad**: Especialmente grasa abdominal
- **Vida sedentaria**: Falta de actividad física regular
- **Antecedentes familiares**: Historia familiar de diabetes
- **Edad**: Mayor riesgo después de los 45 años
- **Presión arterial alta**: Hipertensión arterial
- **Colesterol alto**: Niveles elevados de lípidos

## Estrategias de Prevención

### 1. Alimentación Saludable
- **Controla las porciones**: Usa platos más pequeños
- **Elige carbohidratos complejos**: Cereales integrales, legumbres
- **Aumenta las fibras**: Frutas, verduras, granos enteros
- **Limita azúcares procesados**: Refrescos, dulces, postres
- **Incluye proteínas magras**: Pescado, pollo, legumbres

### 2. Actividad Física Regular
- **Mínimo 150 minutos/semana**: Actividad aeróbica moderada
- **Ejercicios de fuerza**: 2-3 veces por semana
- **Actividades diarias**: Caminar, subir escaleras, jardín

### 3. Mantén un Peso Saludable
- **Pérdida gradual**: 1-2 kg por mes
- **Objetivo realista**: Reducir 5-10% del peso corporal
- **Monitoreo regular**: Pesarse semanalmente

### 4. Controles Médicos Regulares
- **Exámenes de glucosa**: Anualmente después de los 45 años
- **Presión arterial**: Control regular
- **Perfil lipídico**: Colesterol y triglicéridos

## Señales de Alerta
**Consulta a tu médico si experimentas:**
- Sed excesiva
- Micción frecuente
- Fatiga inexplicable
- Visión borrosa
- Cicatrización lenta de heridas

## Recuerda
La prevención de la diabetes tipo 2 está en tus manos. Los cambios pequeños y constantes en tu estilo de vida pueden hacer una gran diferencia en tu salud a largo plazo.

---
*Este folleto es solo para fines informativos. Siempre consulta con tu profesional de la salud para obtener consejos médicos personalizados.*`,
    "exercise-benefits": `# Los Beneficios del Ejercicio Regular

## Introducción
El ejercicio regular es una de las mejores inversiones que puedes hacer en tu salud. No se trata solo de mantener un peso saludable, sino de mejorar tu calidad de vida en múltiples aspectos.

## Beneficios Físicos

### Sistema Cardiovascular
- **Fortalece el corazón**: Mejora la eficiencia del bombeo sanguíneo
- **Reduce la presión arterial**: Disminuye el riesgo de hipertensión
- **Mejora la circulación**: Optimiza el flujo sanguíneo
- **Controla el colesterol**: Aumenta el HDL (bueno) y reduce el LDL (malo)

### Sistema Musculoesquelético
- **Fortalece músculos y huesos**: Previene la osteoporosis
- **Mejora la flexibilidad**: Mantiene la movilidad articular
- **Previene caídas**: Mejor equilibrio y coordinación
- **Reduce dolores**: Especialmente dolor de espalda

### Control del Peso
- **Quema calorías**: Ayuda a mantener un peso saludable
- **Acelera el metabolismo**: Continúa quemando calorías post-ejercicio
- **Construye masa muscular**: Más músculo = más calorías quemadas

## Beneficios Mentales y Emocionales

### Salud Mental
- **Reduce el estrés**: Libera tensiones acumuladas
- **Combate la depresión**: Libera endorfinas naturales
- **Mejora el estado de ánimo**: Sensación de bienestar
- **Aumenta la autoestima**: Mejora la percepción corporal

### Función Cognitiva
- **Mejora la memoria**: Estimula el crecimiento de nuevas células cerebrales
- **Aumenta la concentración**: Mayor flujo sanguíneo al cerebro
- **Previene el deterioro cognitivo**: Protege contra demencia

### Calidad del Sueño
- **Facilita el sueño**: Te ayuda a dormir más profundamente
- **Regula los ciclos**: Mejora la calidad del descanso
- **Reduce el insomnio**: Cansa físicamente de manera saludable

## Recomendaciones Prácticas

### Para Principiantes
1. **Comienza despacio**: 10-15 minutos diarios
2. **Elige actividades que disfrutes**: Caminar, bailar, nadar
3. **Establece metas realistas**: Pequeños logros constantes
4. **Busca apoyo**: Ejercítate con amigos o familia

### Rutina Recomendada
- **Lunes/Miércoles/Viernes**: 30 min cardio moderado
- **Martes/Jueves**: 20 min ejercicios de fuerza
- **Sábado**: Actividad divertida (deportes, senderismo)
- **Domingo**: Descanso o actividad suave (yoga, estiramientos)

### Tipos de Ejercicio
1. **Aeróbico**: Caminar, correr, nadar, ciclismo
2. **Fuerza**: Pesas, bandas elásticas, ejercicios con peso corporal
3. **Flexibilidad**: Yoga, estiramientos, tai chi
4. **Equilibrio**: Yoga, pilates, ejercicios específicos

## Consejos de Seguridad
- **Consulta a tu médico**: Antes de iniciar un programa intenso
- **Calentamiento**: 5-10 minutos antes del ejercicio
- **Hidratación**: Bebe agua antes, durante y después
- **Escucha tu cuerpo**: Descansa si sientes dolor
- **Progresión gradual**: Aumenta intensidad lentamente

## El Ejercicio es Medicina
Recuerda que el ejercicio es una forma de medicina preventiva. No necesitas ser un atleta para obtener beneficios significativos. La consistencia es más importante que la intensidad.

**¡Empieza hoy! Tu cuerpo y mente te lo agradecerán mañana.**`
  }

  const handleGenerate = async () => {
    if (!prompt.trim() || !currentTemplate) {
      toast.error("Por favor completa todos los campos")
      return
    }

    setIsGenerating(true)
    
    // Simulate AI generation
    setTimeout(() => {
      const contentKey = prompt.toLowerCase().includes("diabetes") ? "diabetes-prevention" : "exercise-benefits"
      setGeneratedContent(mockGeneratedContent[contentKey as keyof typeof mockGeneratedContent])
      setIsGenerating(false)
      toast.success("¡Contenido generado exitosamente!")
    }, 3000)
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedContent)
    toast.success("Contenido copiado al portapapeles")
  }

  const handleRegenerate = () => {
    handleGenerate()
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
          <Sparkles className="h-8 w-8 text-primary" />
          Herramientas IA
        </h1>
        <p className="text-muted-foreground">
          Genera contenido médico profesional con inteligencia artificial
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Generator Form */}
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Generar Contenido</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Template Selection */}
              <div className="space-y-2">
                <Label>Tipo de Contenido</Label>
                <Select value={currentTemplate} onValueChange={setCurrentTemplate}>
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar plantilla" />
                  </SelectTrigger>
                  <SelectContent>
                    {templates.map((template) => (
                      <SelectItem key={template.id} value={template.id}>
                        <div className="flex items-center justify-between w-full">
                          <span>{template.name}</span>
                          <Badge variant="secondary" className="ml-2">
                            {template.category}
                          </Badge>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Prompt Input */}
              <div className="space-y-2">
                <Label>Descripción del Contenido</Label>
                <Textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Ej. Crea un folleto sobre prevención de diabetes para pacientes de mediana edad..."
                  rows={4}
                />
              </div>

              {/* Generate Button */}
              <Button 
                onClick={handleGenerate}
                disabled={isGenerating || !prompt.trim() || !currentTemplate}
                className="w-full"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generando...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Generar Contenido
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Template Preview */}
          {currentTemplate && (
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Vista Previa de Plantilla</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-xs text-muted-foreground font-mono bg-muted p-3 rounded">
                  {templates.find(t => t.id === currentTemplate)?.preview}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Generated Content */}
        <div className="lg:col-span-2">
          <Card className="min-h-[600px]">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Contenido Generado</CardTitle>
                {generatedContent && (
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={handleCopy}>
                      <Copy className="mr-2 h-4 w-4" />
                      Copiar
                    </Button>
                    <Button size="sm" variant="outline" onClick={handleRegenerate}>
                      <RefreshCw className="mr-2 h-4 w-4" />
                      Regenerar
                    </Button>
                    <Button size="sm">
                      <Download className="mr-2 h-4 w-4" />
                      Descargar
                    </Button>
                  </div>
                )}
              </div>
            </CardHeader>
            <CardContent>
              {isGenerating ? (
                <div className="flex flex-col items-center justify-center h-96 space-y-4">
                  <Loader2 className="h-12 w-12 animate-spin text-primary" />
                  <div className="text-center">
                    <h3 className="text-lg font-medium">Generando contenido...</h3>
                    <p className="text-muted-foreground">
                      La IA está creando contenido médico profesional para ti
                    </p>
                  </div>
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              ) : generatedContent ? (
                <div className="prose prose-sm max-w-none">
                  <pre className="whitespace-pre-wrap text-sm leading-relaxed">
                    {generatedContent}
                  </pre>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-96 space-y-4 text-center">
                  <FileText className="h-16 w-16 text-muted-foreground" />
                  <div>
                    <h3 className="text-lg font-medium text-muted-foreground mb-2">
                      Listo para generar contenido
                    </h3>
                    <p className="text-muted-foreground">
                      Selecciona una plantilla, describe lo que necesitas y genera contenido profesional con IA.
                    </p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}