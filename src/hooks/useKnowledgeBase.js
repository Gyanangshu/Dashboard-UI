import { useState, useMemo, useEffect } from 'react';
import { DEFAULT_ROWS_PER_PAGE, STORAGE_KEY } from '../constants';
import { INITIAL_KB_DATA } from '../data/mockData';

const useKnowledgeBase = () => {
    const [useForms, setUseForms] = useState(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            return saved ? JSON.parse(saved) : INITIAL_KB_DATA;
        } catch {
            return INITIAL_KB_DATA;
        }
    });

    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [perPage, setPerPage] = useState(DEFAULT_ROWS_PER_PAGE);
    const [search, setSearch] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState('');
    const [editingForm, setEditingForm] = useState(null);

    // add form data to localStorage
    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(useForms));
    }, [useForms]);

    // using debounce to delay search input processing until user stops typing for 400ms
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(search);
        }, 400);

        return () => clearTimeout(timer);
    }, [search]);

    // filter search results
    const filteredForms = useMemo(() => {
        const input = debouncedSearch.trim().toLowerCase();
        if (!input) return useForms;

        return useForms.filter((form) =>
            form.name.toLowerCase().includes(input) ||
            form.description?.toLowerCase().includes(input)
        );
    }, [useForms, debouncedSearch]);

    // pagination logic
    const totalPages = Math.max(1, Math.ceil(filteredForms.length / perPage));
    const page = Math.min(currentPage, totalPages);
    const paginated = filteredForms.slice((page - 1) * perPage, page * perPage);

    // form actions
    const addForm = (formData) => {
        setUseForms((prev) => [
            { id: Date.now(), createdAt: new Date().toISOString().split('T')[0], ...formData },
            ...prev
        ]);
        setIsDrawerOpen(false);
        setCurrentPage(1); // I am adding new form cards at the beginning of the page. So, currentPage is set to 1 inorder to see the latest card added.
    };

    const editForm = (updatedData) => {
        setUseForms((prev) =>
            prev.map((item) => item.id === editingForm.id ? { ...item, ...updatedData } : item)
        );
        setEditingForm(null);
        setIsDrawerOpen(false);
    };

    const deleteForm = (id) => {
        setUseForms((prev) =>
            prev.filter((item) => item.id !== id)
        );
    };

    const openCreateDrawer = () => {
        setEditingForm(null);
        setIsDrawerOpen(true);
    };

    const openEditDrawer = (form) => {
        setEditingForm(form);
        setIsDrawerOpen(true);
    };

    const closeDrawer = () => {
        setIsDrawerOpen(false);
        setEditingForm(null);
    };

    const handlePerPageChange = (value) => {
        setPerPage(Number(value));
    };

    return {
        useForms,
        isDrawerOpen,
        setIsDrawerOpen,
        currentPage,
        setCurrentPage,
        perPage,
        setPerPage,
        search,
        setSearch,
        paginated,
        filteredForms,
        totalPages,
        page,
        addForm,
        handlePerPageChange,
        openCreateDrawer,
        editingForm,
        editForm,
        deleteForm,
        openEditDrawer,
        closeDrawer
    };
};

export default useKnowledgeBase;