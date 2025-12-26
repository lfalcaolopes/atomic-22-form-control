import {
  ControlledRadio,
  HookRadioController,
  HookRadioRegister,
  UncontrolledRadio,
} from './RadioInputs'
import {
  ControlledSelect,
  HookSelectController,
  HookSelectRegister,
  UncontrolledSelect,
} from './SelectInputs'
import {
  ControlledText,
  HookTextController,
  HookTextRegister,
  UncontrolledText,
} from './TextInputs'

function App() {
  console.log('App render')

  return (
    <div className='min-h-screen bg-gray-900 p-8'>
      <div className='mx-auto max-w-[1800px]'>
        <h1 className='mb-8 text-3xl font-bold text-white'>Form Control - Examples</h1>

        {/* Text Inputs */}
        <div className='mb-12'>
          <h2 className='mb-6 text-2xl font-semibold text-white'>Text Inputs</h2>
          <div className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4'>
            <div>
              <h3 className='mb-4 text-lg font-semibold text-gray-300'>Controlled</h3>
              <ControlledText />
            </div>

            <div>
              <h3 className='mb-4 text-lg font-semibold text-gray-300'>Uncontrolled</h3>
              <UncontrolledText />
            </div>

            <div>
              <h3 className='mb-4 text-lg font-semibold text-gray-300'>Hook - Register</h3>
              <HookTextRegister />
            </div>

            <div>
              <h3 className='mb-4 text-lg font-semibold text-gray-300'>Hook - Controller</h3>
              <HookTextController />
            </div>
          </div>
        </div>

        {/* Select Inputs */}
        <div className='mb-12'>
          <h2 className='mb-6 text-2xl font-semibold text-white'>Select Inputs</h2>
          <div className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4'>
            <div>
              <h3 className='mb-4 text-lg font-semibold text-gray-300'>Controlled</h3>
              <ControlledSelect />
            </div>

            <div>
              <h3 className='mb-4 text-lg font-semibold text-gray-300'>Uncontrolled</h3>
              <UncontrolledSelect />
            </div>

            <div>
              <h3 className='mb-4 text-lg font-semibold text-gray-300'>Hook - Register</h3>
              <HookSelectRegister />
            </div>

            <div>
              <h3 className='mb-4 text-lg font-semibold text-gray-300'>Hook - Controller</h3>
              <HookSelectController />
            </div>
          </div>
        </div>

        {/* Radio Inputs */}
        <div className='mb-12'>
          <h2 className='mb-6 text-2xl font-semibold text-white'>Radio Inputs</h2>
          <div className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4'>
            <div>
              <h3 className='mb-4 text-lg font-semibold text-gray-300'>Controlled</h3>
              <ControlledRadio />
            </div>

            <div>
              <h3 className='mb-4 text-lg font-semibold text-gray-300'>Uncontrolled</h3>
              <UncontrolledRadio />
            </div>

            <div>
              <h3 className='mb-4 text-lg font-semibold text-gray-300'>Hook - Register</h3>
              <HookRadioRegister />
            </div>

            <div>
              <h3 className='mb-4 text-lg font-semibold text-gray-300'>Hook - Controller</h3>
              <HookRadioController />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
