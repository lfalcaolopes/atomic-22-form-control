import { useRef, useState } from 'react'
import { Controller, useController, useForm } from 'react-hook-form'

export function ControlledText() {
  const [value, setValue] = useState('')

  console.log('ControlledText:', value)

  return (
    <div className='space-y-4 rounded-lg bg-gray-800 p-6 shadow-lg'>
      <div>
        <label className='mb-2 block text-sm font-medium text-gray-300'>Nome</label>
        <input
          type='text'
          value={value}
          className='w-full rounded-lg border-2 border-gray-600 bg-gray-700 px-4 py-2 text-white placeholder-gray-400 transition-colors focus:border-blue-500 focus:outline-none'
          placeholder='Digite seu nome'
          onChange={(e) => setValue(e.target.value)}
        />
      </div>
    </div>
  )
}

export function UncontrolledText() {
  const ref = useRef<HTMLInputElement>(null)

  console.log('UncontrolledText:', ref.current?.value)

  return (
    <div className='space-y-4 rounded-lg bg-gray-800 p-6 shadow-lg'>
      <div>
        <label className='mb-2 block text-sm font-medium text-gray-300'>Nome</label>
        <input
          type='text'
          className='w-full rounded-lg border-2 border-gray-600 bg-gray-700 px-4 py-2 text-white placeholder-gray-400 transition-colors focus:border-blue-500 focus:outline-none'
          placeholder='Digite seu nome'
          ref={ref}
        />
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

export function HookTextRegister() {
  type FormData = {
    name: string
  }

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ mode: 'onBlur' })

  function onSubmit(data: FormData) {
    console.log('HookTextRegister:', data, errors)
  }

  console.log('registerRender', errors.name)

  return (
    <div className='space-y-4 rounded-lg bg-gray-800 p-6 shadow-lg'>
      <div>
        <label className='mb-2 block text-sm font-medium text-gray-300'>Nome</label>
        <input
          {...register('name', {
            required: true,
            maxLength: 5,
            minLength: 3,
          })}
          className='w-full rounded-lg border-2 border-gray-600 bg-gray-700 px-4 py-2 text-white placeholder-gray-400 transition-colors focus:border-blue-500 focus:outline-none'
          placeholder='Digite seu nome'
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

export function HookTextController() {
  type FormData = {
    name: string
  }

  const { control, handleSubmit } = useForm<FormData>({ defaultValues: { name: '' } })

  function onSubmit(data: FormData) {
    console.log('HookTextController:', data)
  }

  console.log('TextControllerRender')

  return (
    <div className='space-y-4 rounded-lg bg-gray-800 p-6 shadow-lg'>
      <div>
        <label className='mb-2 block text-sm font-medium text-gray-300'>Nome</label>
        <Controller
          name='name'
          control={control}
          render={({ field }) => {
            console.log('fieldInside Render:', field)
            return (
              <input
                {...field}
                className='w-full rounded-lg border-2 border-gray-600 bg-gray-700 px-4 py-2 text-white placeholder-gray-400 transition-colors focus:border-blue-500 focus:outline-none'
                placeholder='Digite seu nome'
              />
            )
          }}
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
