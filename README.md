# 🏥 Clínica Online

Aplicación desarrollada para el segundo tp de la materia Laboratorio de Computación IV.
Su objetivo es brindar una plataforma integral para la gestión de turnos médicos, facilitando la interacción entre pacientes, especialistas y administradores.

El sistema permite:

* Solicitar y gestionar turnos de manera rápida y segura.

* Administrar usuarios (altas, bajas, habilitación de especialistas, creación desde admin).

* Registrar y consultar historias clínicas, incluyendo campos dinámicos y datos médicos relevantes.

* Configurar horarios de atención según cada especialista.

* Visualizar estadísticas avanzadas, como ingresos al sistema, turnos por día, especialidad o profesional.

* Subir y gestionar imágenes (fotos de perfil y documentos).

* Acceder mediante login con validaciones y usuarios rápidos.

---

## 🏠 Home

Pantalla inicial con acceso directo a Login y Registro.

![Home](/public/capturasApp/HOME.png)

---

## 📝 Registro

Formulario de alta para Pacientes, Especialistas y Administradores (cuando se ingresa desde el panel admin).
Incluye Validaciones personalizadas, Selección y creación de especialidades, carga de imágenes, Captcha y Obras sociales dinámicas

![Registro](/public/capturasApp/REGISTRO.png)

---

## 🔐 Login

Pantalla de ingreso con Verificación de usuario, Acceso según rol, Botones de ingreso rápido
Restricción: solo especialistas habilitados y usuarios con mail confirmado

<p align="center">
  <img src="https://ymzedpvsbweedvgvuyfq.supabase.co/storage/v1/object/public/App%20capturas/LOGIN.png" alt="Login" width="450"/>
</p>

---



## 📆 Solicitar Turno

Sección para Pacientes y Administradores que les permite seleccionar especialidad, especialista y día y horario disponible.


![Solicitar Turnos](/public/capturasApp/SOLICITARTURNOS.png)

---

## 📋 Mis Turnos


Como especialista pueden Ver turnos asignados y Aceptarlos, rechazarlos, cancelarlos o finalizarlos. Completar reseña y registrar historia clínica

Como paciente ver turnos propios, cancelarlos, completar encuesta y ver reseña y calificar atención

![Mis Turnos](/public/capturasApp/TURNOS.png) 

---

## 👤 Mi Perfil

Sección para visualizar la información personal.
En el caso de los especialistas, pueden configurar sus horarios de atención con validaciones según los días hábiles de la clínica.

![Mi Perfil](/public/capturasApp/PERFIL.png)

## 📊 Estadísticas

Sección exclusiva del administrador para ver graficos de barra, línea y torta de turnos por especialidad, turnos por día y turnos por especialista. Y ver grilla de ingresos al sistema por día.

![Estadísticas](/public/capturasApp/ESTADISTICAS.png)

## 🧑‍⚕️ Pacientes

Sección exclusiva del especialista que permite ver las historias clínicas de los pacientes que fueron atendido al menos una vez. Y también su reseña y diagnóstico

![Pacientes](/public/capturasApp/PACIENTES.png)


## 👤 Usuarios

Sección exclusiva del administrador que permite gestionar a los usuarios, habilitando especialistas, crea usuarios de tipo administrador, especialista y pacientes, habilita/deshabilita captcha, y puede ver las historias clínicas según paciente o especialista. 

![Usuarios](/public/capturasApp/USUARIOS.png)
