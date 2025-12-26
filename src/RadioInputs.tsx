import { useRef, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'

export function ControlledRadio() {
  const [value, setValue] = useState('')

  console.log('ControlledRadio:', value)

  return (
    <div className='space-y-4 rounded-lg bg-gray-800 p-6 shadow-lg'>
      <div>
        <label className='mb-3 block text-sm font-medium text-gray-300'>Plano</label>
        <div className='flex flex-col gap-3'>
          <label className='flex cursor-pointer items-center space-x-3 rounded-lg p-3 transition-colors hover:bg-gray-700'>
            <input
              type='radio'
              name='plan'
              value='basic'
              checked={value === 'basic'}
              onChange={() => setValue('basic')}
              className='h-4 w-4 border-gray-600 bg-gray-700 text-blue-600 focus:ring-blue-500'
            />
            <span className='text-white'>Básico</span>
          </label>

          <label className='flex cursor-pointer items-center space-x-3 rounded-lg p-3 transition-colors hover:bg-gray-700'>
            <input
              type='radio'
              name='plan'
              value='pro'
              checked={value === 'pro'}
              onChange={() => setValue('pro')}
              className='h-4 w-4 border-gray-600 bg-gray-700 text-blue-600 focus:ring-blue-500'
            />
            <span className='text-white'>Pro</span>
          </label>

          <label className='flex cursor-pointer items-center space-x-3 rounded-lg p-3 transition-colors hover:bg-gray-700'>
            <input
              type='radio'
              name='plan'
              value='enterprise'
              checked={value === 'enterprise'}
              onChange={() => setValue('enterprise')}
              className='h-4 w-4 border-gray-600 bg-gray-700 text-blue-600 focus:ring-blue-500'
            />
            <span className='text-white'>Enterprise</span>
          </label>
        </div>
      </div>
    </div>
  )
}

export function UncontrolledRadio() {
  const formRef = useRef<HTMLFormElement>(null)

  function handleSubmit() {
    if (!formRef.current) return

    const formData = new FormData(formRef.current)
    const value = formData.get('plan')

    console.log('UncontrolledRadio:', value)
  }

  return (
    <form ref={formRef} className='space-y-4 rounded-lg bg-gray-800 p-6 shadow-lg'>
      <div>
        <label className='mb-3 block text-sm font-medium text-gray-300'>Plano</label>
        <div className='flex flex-col gap-3'>
          <label className='flex cursor-pointer items-center space-x-3 rounded-lg p-3 transition-colors hover:bg-gray-700'>
            <input
              type='radio'
              name='plan'
              value='basic'
              className='h-4 w-4 border-gray-600 bg-gray-700 text-blue-600 focus:ring-blue-500'
            />
            <span className='text-white'>Básico</span>
          </label>

          <label className='flex cursor-pointer items-center space-x-3 rounded-lg p-3 transition-colors hover:bg-gray-700'>
            <input
              type='radio'
              name='plan'
              value='pro'
              className='h-4 w-4 border-gray-600 bg-gray-700 text-blue-600 focus:ring-blue-500'
            />
            <span className='text-white'>Pro</span>
          </label>

          <label className='flex cursor-pointer items-center space-x-3 rounded-lg p-3 transition-colors hover:bg-gray-700'>
            <input
              type='radio'
              name='plan'
              value='enterprise'
              className='h-4 w-4 border-gray-600 bg-gray-700 text-blue-600 focus:ring-blue-500'
            />
            <span className='text-white'>Enterprise</span>
          </label>
        </div>
      </div>
      <button
        type='button'
        onClick={handleSubmit}
        className='w-full rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white transition-colors hover:bg-blue-700'
      >
        Ver selecionado
      </button>
    </form>
  )
}

export function HookRadioRegister() {
  type FormData = {
    plan: string
  }

  const { register, handleSubmit } = useForm<FormData>()

  function onSubmit(data: FormData) {
    console.log('HookRadioRegister:', data)
  }

  return (
    <div className='space-y-4 rounded-lg bg-gray-800 p-6 shadow-lg'>
      <div>
        <label className='mb-3 block text-sm font-medium text-gray-300'>Plano</label>
        <div className='flex flex-col gap-3'>
          <label className='flex cursor-pointer items-center space-x-3 rounded-lg p-3 transition-colors hover:bg-gray-700'>
            <input
              type='radio'
              value='basic'
              {...register('plan', { required: true })}
              className='h-4 w-4 border-gray-600 bg-gray-700 text-blue-600 focus:ring-blue-500'
            />
            <span className='text-white'>Básico</span>
          </label>

          <label className='flex cursor-pointer items-center space-x-3 rounded-lg p-3 transition-colors hover:bg-gray-700'>
            <input
              type='radio'
              value='pro'
              {...register('plan', { required: true })}
              className='h-4 w-4 border-gray-600 bg-gray-700 text-blue-600 focus:ring-blue-500'
            />
            <span className='text-white'>Pro</span>
          </label>

          <label className='flex cursor-pointer items-center space-x-3 rounded-lg p-3 transition-colors hover:bg-gray-700'>
            <input
              type='radio'
              value='enterprise'
              {...register('plan', { required: true })}
              className='h-4 w-4 border-gray-600 bg-gray-700 text-blue-600 focus:ring-blue-500'
            />
            <span className='text-white'>Enterprise</span>
          </label>
        </div>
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

export function HookRadioController() {
  type FormData = {
    plan: string
  }

  const { control, handleSubmit } = useForm<FormData>()

  function onSubmit(data: FormData) {
    console.log('HookRadioController:', data)
  }

  return (
    <div className='space-y-4 rounded-lg bg-gray-800 p-6 shadow-lg'>
      <div>
        <label className='mb-3 block text-sm font-medium text-gray-300'>Plano</label>
        <Controller
          name='plan'
          control={control}
          render={({ field }) => (
            <div className='flex flex-col gap-3'>
              <label className='flex cursor-pointer items-center space-x-3 rounded-lg p-3 transition-colors hover:bg-gray-700'>
                <input
                  type='radio'
                  checked={field.value === 'basic'}
                  onChange={() => field.onChange('basic')}
                  className='h-4 w-4 border-gray-600 bg-gray-700 text-blue-600 focus:ring-blue-500'
                />
                <span className='text-white'>Básico</span>
              </label>

              <label className='flex cursor-pointer items-center space-x-3 rounded-lg p-3 transition-colors hover:bg-gray-700'>
                <input
                  type='radio'
                  checked={field.value === 'pro'}
                  onChange={() => field.onChange('pro')}
                  className='h-4 w-4 border-gray-600 bg-gray-700 text-blue-600 focus:ring-blue-500'
                />
                <span className='text-white'>Pro</span>
              </label>

              <label className='flex cursor-pointer items-center space-x-3 rounded-lg p-3 transition-colors hover:bg-gray-700'>
                <input
                  type='radio'
                  checked={field.value === 'enterprise'}
                  onChange={() => field.onChange('enterprise')}
                  className='h-4 w-4 border-gray-600 bg-gray-700 text-blue-600 focus:ring-blue-500'
                />
                <span className='text-white'>Enterprise</span>
              </label>
            </div>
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
