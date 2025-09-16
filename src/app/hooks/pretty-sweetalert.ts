export const errorTemplate = (error: any): Record<string, any> => {
  return {
    icon: "error",
    showDenyButton: true,
    showConfirmButton: false,
    showCancelButton: false,
    denyButtonText: "Cerrar",
    html: `
    <div class="text-left">
      <div class="bg-red-50 border border-red-300 text-red-800 text-sm rounded-lg p-4 mb-3">
        <p class="font-semibold">Algo salió mal, consulta con tu administrador.</p>
        <p class="text-red-600 text-xs">${error?.statusText}</p>
      </div>

      <div class="bg-gray-900 text-gray-100 text-xs rounded-lg overflow-x-auto p-3 font-mono">
        <p class="mb-2"><strong>Error object:</strong></p>
        <pre class="whitespace-pre-wrap">${JSON.stringify(error.error, null, 2)}</pre>
      </div>
    </div>
  `
  }
}

export const errorSimpleTemplate = (message: string): Record<string, any> => {
  return {
    icon: "error",
    showCancelButton: false,
    showConfirmButton: false,
    showDenyButton: true,
    denyButtonText: "Cerrar",
    html: `
      <div class="flex flex-col items-center text-center">
        <p class="text-sm text-gray-600 max-w-sm leading-relaxed">
          ${message}
        </p>
        <div class="w-12 h-1 bg-gradient-to-r from-red-500 to-pink-600 rounded-full mt-4"></div>
      </div>
    `
  }
}

export const questionTemplate = (message: string): Record<string, any> => {
  return {
    icon: "question",
    showConfirmButton: true,
    showDenyButton: true,
    showCancelButton: false,
    denyButtonText: "No",
    confirmButtonText: "Si",
    html: `
      <div class="flex flex-col items-center text-center">
        <h2 class="text-xl font-semibold text-gray-800 mb-2">
          Necesitamos tu confirmación
        </h2>
        <p class="text-sm text-gray-600 max-w-sm leading-relaxed">
          ${message}
        </p>
        <div class="w-12 h-1 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full mt-4"></div>
      </div>
    `
  }
}

export const successTemplate = (message: string): Record<string, any> => {
  return {
    icon: "success",
    showDenyButton: false,
    showCancelButton: false,
    showConfirmButton: true,
    confirmButtonText: "Cerrar",
    html: `
    <div class="flex flex-col items-center text-center">
      <h2 class="text-xl font-bold text-gray-800 mb-2">¡Operación exitosa!</h2>
      <p class="text-sm text-gray-600 max-w-sm leading-relaxed capitalize">
        ${message}
      </p>
      <div class="w-12 h-1 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full mt-4"></div>
    </div>
    `
  }
}

export const warningTemplate = (message: string): Record<string, any> => {
  return {
    icon: "warning",
    showConfirmButton: false,
    showDenyButton: false,
    showCancelButton: true,
    cancelButtonText: "Entiendo",
    html: `
      <div class="flex flex-col items-center text-center">
        <h2 class="text-2xl font-extrabold text-yellow-700 mb-2">
          Cuidado
        </h2>
        <p class="text-sm text-gray-600 max-w-sm leading-relaxed">
          ${message}
        </p>
        <div class="w-12 h-1 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full mt-4"></div>
      </div>
    `
  }
}
