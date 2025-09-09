import { PrismaClient } from "@prisma/client"
import bcrypt from "bcryptjs"

const prisma = new PrismaClient()

const patients = [
  { name: "María González Pérez", email: "maria.gonzalez@email.com", phone: "+52 555-0101", gender: "Femenino", dateOfBirth: new Date("1985-03-15"), address: "Calle Primera 123, CDMX" },
  { name: "Carlos Rodríguez López", email: "carlos.rodriguez@email.com", phone: "+52 555-0102", gender: "Masculino", dateOfBirth: new Date("1978-07-22"), address: "Av. Segunda 456, Guadalajara" },
  { name: "Ana López Martínez", email: "ana.lopez@email.com", phone: "+52 555-0103", gender: "Femenino", dateOfBirth: new Date("1992-11-08"), address: "Blvd. Tercero 789, Monterrey" },
  { name: "Pedro Martínez Silva", email: "pedro.martinez@email.com", phone: "+52 555-0104", gender: "Masculino", dateOfBirth: new Date("1965-05-12"), address: "Calle Cuarta 321, Puebla" },
  { name: "Laura Silva Chen", email: "laura.silva@email.com", phone: "+52 555-0105", gender: "Femenino", dateOfBirth: new Date("1989-09-30"), address: "Av. Quinta 654, Tijuana" },
  { name: "Roberto Chen Wang", email: "roberto.chen@email.com", phone: "+52 555-0106", gender: "Masculino", dateOfBirth: new Date("1976-12-03"), address: "Calle Sexta 987, León" },
  { name: "Carmen Herrera Ruiz", email: "carmen.herrera@email.com", phone: "+52 555-0107", gender: "Femenino", dateOfBirth: new Date("1983-01-18"), address: "Av. Séptima 147, Querétaro" },
  { name: "José García Torres", email: "jose.garcia@email.com", phone: "+52 555-0108", gender: "Masculino", dateOfBirth: new Date("1970-08-25"), address: "Blvd. Octavo 258, Mérida" },
  { name: "Patricia Vega Morales", email: "patricia.vega@email.com", phone: "+52 555-0109", gender: "Femenino", dateOfBirth: new Date("1994-04-07"), address: "Calle Novena 369, Toluca" },
  { name: "Daniel Cruz Jiménez", email: "daniel.cruz@email.com", phone: "+52 555-0110", gender: "Masculino", dateOfBirth: new Date("1987-06-14"), address: "Av. Décima 741, Cuernavaca" }
]

const appointmentTypes = ["Consulta general", "Seguimiento", "Primera consulta", "Revisión", "Urgencia", "Terapia", "Chequeo"]
const appointmentStatuses = ["scheduled", "completed", "cancelled"]

async function main() {
  console.log("🌱 Iniciando seed de la base de datos...")

  // Clear existing data in the correct order (foreign key constraints)
  await prisma.appointment.deleteMany()
  await prisma.patient.deleteMany()
  await prisma.user.deleteMany()
  await prisma.aIGeneration.deleteMany()

  console.log("🧹 Datos existentes eliminados")

  // Create demo user
  const hashedPassword = await bcrypt.hash("demo123", 10)
  const user = await prisma.user.create({
    data: {
      email: "demo@promarc.com",
      name: "Dr. Roberto Méndez",
      password: hashedPassword,
      role: "professional",
      avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face",
    },
  })

  console.log("👤 Usuario demo creado:", user.email)

  // Create patients
  const createdPatients = []
  for (const patientData of patients) {
    const patient = await prisma.patient.create({
      data: {
        ...patientData,
        notes: `Paciente registrado en el sistema. Historial médico disponible.`,
        status: "active"
      },
    })
    createdPatients.push(patient)
  }

  console.log(`👥 ${createdPatients.length} pacientes creados`)

  // Create appointments (mix of past and future)
  const appointments = []
  const now = new Date()
  
  // Past appointments (completed)
  for (let i = 0; i < 50; i++) {
    const daysAgo = Math.floor(Math.random() * 30) + 1 // 1-30 days ago
    const appointmentDate = new Date(now.getTime() - (daysAgo * 24 * 60 * 60 * 1000))
    appointmentDate.setHours(8 + Math.floor(Math.random() * 10), [0, 30][Math.floor(Math.random() * 2)], 0, 0)
    
    appointments.push({
      title: appointmentTypes[Math.floor(Math.random() * appointmentTypes.length)],
      description: "Cita médica programada",
      date: appointmentDate,
      duration: [30, 60, 90][Math.floor(Math.random() * 3)],
      status: Math.random() > 0.1 ? "completed" : "cancelled", // 90% completed, 10% cancelled
      type: appointmentTypes[Math.floor(Math.random() * appointmentTypes.length)],
      patientId: createdPatients[Math.floor(Math.random() * createdPatients.length)].id,
      userId: user.id,
    })
  }

  // Future appointments (scheduled)
  for (let i = 0; i < 25; i++) {
    const daysAhead = Math.floor(Math.random() * 30) + 1 // 1-30 days ahead
    const appointmentDate = new Date(now.getTime() + (daysAhead * 24 * 60 * 60 * 1000))
    appointmentDate.setHours(8 + Math.floor(Math.random() * 10), [0, 30][Math.floor(Math.random() * 2)], 0, 0)
    
    appointments.push({
      title: appointmentTypes[Math.floor(Math.random() * appointmentTypes.length)],
      description: "Cita médica programada",
      date: appointmentDate,
      duration: [30, 60, 90][Math.floor(Math.random() * 3)],
      status: "scheduled",
      type: appointmentTypes[Math.floor(Math.random() * appointmentTypes.length)],
      patientId: createdPatients[Math.floor(Math.random() * createdPatients.length)].id,
      userId: user.id,
    })
  }

  // Create appointments
  for (const appointmentData of appointments) {
    await prisma.appointment.create({
      data: appointmentData,
    })
  }

  console.log(`📅 ${appointments.length} citas creadas`)

  // Create AI generations
  const aiGenerations = [
    {
      type: "brochure",
      title: "Folleto: Prevención de Diabetes",
      content: "# Prevención de Diabetes\n\n## ¿Qué es la diabetes?\nLa diabetes es una enfermedad crónica que afecta la forma en que el cuerpo procesa el azúcar en la sangre...\n\n## Factores de riesgo\n- Sobrepeso\n- Vida sedentaria\n- Antecedentes familiares\n\n## Prevención\n- Mantener una dieta saludable\n- Realizar ejercicio regularmente\n- Controlar el peso",
      prompt: "Crea un folleto informativo sobre prevención de diabetes",
      template: "medical-brochure"
    },
    {
      type: "article",
      title: "Artículo: Beneficios del Ejercicio",
      content: "# Los Beneficios del Ejercicio Regular\n\n## Introducción\nEl ejercicio regular es fundamental para mantener una buena salud...\n\n## Beneficios físicos\n- Fortalecimiento del sistema cardiovascular\n- Mejora de la resistencia\n- Control del peso\n\n## Beneficios mentales\n- Reducción del estrés\n- Mejora del estado de ánimo\n- Mayor energía",
      prompt: "Escribe un artículo sobre los beneficios del ejercicio para pacientes",
      template: "health-article"
    },
    {
      type: "brochure",
      title: "Folleto: Alimentación Saludable",
      content: "# Guía de Alimentación Saludable\n\n## Principios básicos\nUna alimentación equilibrada es clave para mantener la salud...\n\n## Grupos alimenticios\n- Frutas y verduras: 5 porciones al día\n- Cereales integrales\n- Proteínas magras\n- Lácteos bajos en grasa\n\n## Consejos prácticos\n- Beber 8 vasos de agua al día\n- Evitar alimentos procesados\n- Cocinar en casa",
      prompt: "Diseña un folleto sobre alimentación saludable para familias",
      template: "nutrition-guide"
    }
  ]

  for (const generation of aiGenerations) {
    await prisma.aIGeneration.create({
      data: generation,
    })
  }

  console.log(`✨ ${aiGenerations.length} generaciones de IA creadas`)

  console.log("🎉 Seed completado exitosamente!")
  console.log("📧 Credenciales de login: demo@promarc.com / demo123")
}

main()
  .catch((e) => {
    console.error("❌ Error durante el seed:", e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })