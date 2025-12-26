import { useRef, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'

export function ControlledSelect() {
  const [value, setValue] = useState('')

  console.log('ControlledSelect:', value)

  return (
    <div className='space-y-4 rounded-lg bg-gray-800 p-6 shadow-lg'>
      <div>
        <label className='mb-2 block text-sm font-medium text-gray-300'>Papel</label>
        <select
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className='w-full rounded-lg border-2 border-gray-600 bg-gray-700 px-4 py-2 text-white transition-colors focus:border-blue-500 focus:outline-none'
        >
          <option value=''>Selecione um papel</option>
          <option value='admin'>Admin</option>
          <option value='user'>Usuário</option>
          <option value='guest'>Convidado</option>
        </select>
      </div>
    </div>
  )
}

export function UncontrolledSelect() {
  const ref = useRef<HTMLSelectElement>(null)

  console.log('UncontrolledSelect:', ref.current?.value)

  return (
    <div className='space-y-4 rounded-lg bg-gray-800 p-6 shadow-lg'>
      <div>
        <label className='mb-2 block text-sm font-medium text-gray-300'>Papel</label>
        <select
          ref={ref}
          className='w-full rounded-lg border-2 border-gray-600 bg-gray-700 px-4 py-2 text-white transition-colors focus:border-blue-500 focus:outline-none'
        >
          <option value=''>Selecione um papel</option>
          <option value='admin'>Admin</option>
          <option value='user'>Usuário</option>
          <option value='guest'>Convidado</option>
        </select>
      </div>
      <button
        onClick={() => console.log('click', ref.current?.value)}
        className='w-full rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white transition-colors hover:bg-blue-700'
      >
        Enviar
      </button>
    </div>
  )
}

export function HookSelectRegister() {
  type FormData = {
    role: string
  }

  const { register, handleSubmit } = useForm<FormData>()

  function onSubmit(data: FormData) {
    console.log('HookSelectRegister:', data)
  }

  return (
    <div className='space-y-4 rounded-lg bg-gray-800 p-6 shadow-lg'>
      <div>
        <label className='mb-2 block text-sm font-medium text-gray-300'>Papel</label>
        <select
          {...register('role')}
          className='w-full rounded-lg border-2 border-gray-600 bg-gray-700 px-4 py-2 text-white transition-colors focus:border-blue-500 focus:outline-none'
        >
          <option value=''>Selecione um papel</option>
          <option value='admin'>Admin</option>
          <option value='user'>Usuário</option>
          <option value='guest'>Convidado</option>
        </select>
      </div>
      <button
        onClick={handleSubmit(onSubmit)}
        className='w-full rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white transition-colors hover:bg-blue-700'
      >
        Enviar
      </button>
    </div>
  )
}

export function HookSelectController() {
  type FormData = {
    role: string
  }

  const { control, handleSubmit } = useForm<FormData>()

  function onSubmit(data: FormData) {
    console.log('HookSelectController:', data)
  }

  return (
    <div className='space-y-4 rounded-lg bg-gray-800 p-6 shadow-lg'>
      <div>
        <label className='mb-2 block text-sm font-medium text-gray-300'>Papel</label>
        <Controller
          name='role'
          control={control}
          render={({ field }) => (
            <select
              {...field}
              className='w-full rounded-lg border-2 border-gray-600 bg-gray-700 px-4 py-2 text-white transition-colors focus:border-blue-500 focus:outline-none'
            >
              <option value=''>Selecione um papel</option>
              <option value='admin'>Admin</option>
              <option value='user'>Usuário</option>
              <option value='guest'>Convidado</option>
            </select>
          )}
        />
      </div>
      <button
        onClick={handleSubmit(onSubmit)}
        className='w-full rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white transition-colors hover:bg-blue-700'
      >
        Enviar
      </button>
    </div>
  )
}
