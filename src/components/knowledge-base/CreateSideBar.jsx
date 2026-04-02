import { useEffect, useRef, useState } from 'react'
import { IoClose } from "react-icons/io5";
import Button from "../ui/Button"

const EmptyForms = {
  name: '',
  description: '',
  store: 'Qdrant',
  model: 'text-embedding-ada-002',
};

const EmptyErrors = {
  name: '',
  store: '',
  model: ''
};

const CreateSideBar = ({ isOpen, onClose, onSubmit, editingForm }) => {
  const [form, setForm] = useState(EmptyForms);
  const [errors, setErrors] = useState(EmptyErrors);
  const titleRef = useRef(null);
  const isEditMode = !!editingForm;

  useEffect(() => {
    if (!isOpen) return;
    //code's working fine. Might be an eslint error, will fix later
    // eslint-disable-next-line
    setForm(editingForm ? {
      name: editingForm.name,
      description: editingForm.description,
      store: editingForm.store,
      model: editingForm.model,
    } : EmptyForms);

    setErrors(EmptyErrors);
    setTimeout(() => titleRef.current?.focus(), 50);
  }, [isOpen, editingForm]);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({
      ...prev,
      [field]: e.target.value
    }));

    // clearing errors as user types
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }))
  };

  const validate = () => {
    const err = { ...EmptyErrors };

    if (!form.name.trim()) err.name = 'Name is required';
    if (!form.store.trim()) err.store = 'Please, choose a store';
    if (!form.model.trim()) err.model = 'Please, choose a model';

    setErrors(err);
    return !err.name && !err.store && !err.model
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSubmit({
      name: form.name.trim(),
      description: form.description.trim(),
      store: form.store.trim(),
      model: form.model.trim()
    });
  };

  return (
    <div
      className={`fixed inset-0 z-50 transition-all duration-300 ${isOpen ? 'visible' : 'invisible'}`}
      role="dialog"
      aria-modal="true"
      aria-label="Create Knowledge Base"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
      />

      {/* side bar main */}
      <div
        className={`absolute right-0 top-0 flex h-full w-full max-w-lg flex-col bg-white shadow-2xl transition-transform duration-300 ease-out rounded-l-xl ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex items-center justify-between border-b-2 border-border py-4 px-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-800">{isEditMode ? 'Edit Knowledge Base' : 'Create New Knowledge Base'}</h2>
            <p className="text-sm text-foreground">Best for quick answers from documents, websites and text files.</p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close drawer"
            className=" rounded-lg text-foreground transition hover:bg-gray-200 hover:text-gray-700 cursor-pointer"
          >
            <IoClose size={18} />
          </button>
        </div>

        <form className="flex flex-col justify-between flex-1 overflow-y-auto px-6 py-5 text-sm" onSubmit={handleSubmit}>
          <div className='flex flex-col gap-5'>
            <div className='flex flex-col gap-1.5'>
              <label htmlFor="name" className='font-medium'>Name (Cannot be edited later) <span className="ml-1 text-red-500">*</span></label>
              <input
                type="text"
                className={`border rounded-lg py-2 px-3 focus:outline-2 ${isEditMode ? 'bg-gray-50 text-gray-400 cursor-not-allowed border-(--color-border)' : errors.name ? 'border-2 border-red-500 focus:outline-red-500' : 'border-(--color-border) focus:outline-(--color-primary)'}`}
                placeholder='Name'
                name={"name"}
                value={form.name}
                onChange={handleChange('name')}
              />
              {isEditMode && (
                <p className="text-xs text-gray-400">Name cannot be edited after creation.</p>
              )}
              {errors.name && <p className='text-red-500 text-xs mt-1'>{errors.name}</p>}
            </div>

            <div className='flex flex-col gap-1.5'>
              <label htmlFor="description" className='font-medium'>Description</label>
              <textarea
                rows={4}
                className='border border-border rounded-lg py-2 px-3 focus:outline-2 focus:outline-primary'
                placeholder='Description'
                value={form.description}
                onChange={handleChange('description')}
              />
            </div>

            <div className='flex flex-col gap-1.5'>
              <label htmlFor="name" className='font-medium'>Vector Store <span className="ml-1 text-red-500">*</span></label>
              <select className='border border-border rounded-lg py-2 px-3 focus:outline-2 focus:outline-primary' >
                <option value="Qdrant">Qdrant</option>
              </select>
            </div>

            <div className='flex flex-col gap-1.5'>
              <label htmlFor="name" className='font-medium'>LLM Embedding Model <span className="ml-1 text-red-500">*</span></label>
              <select className='border border-border rounded-lg py-2 px-3 focus:outline-2 focus:outline-primary' >
                <option value="text-embedding-ada-002">text-embedding-ada-002</option>
              </select>
            </div>
          </div>

          <div className='flex justify-end'>
            <Button label={isEditMode ? 'Save Changes' : 'Create'} style={"w-fit"} type={"submit"} />
          </div>
        </form>

      </div>
    </div>
  )
}

export default CreateSideBar
