import { useState, useMemo, useEffect } from 'react';
import { DEFAULT_ROWS_PER_PAGE } from '../constants';
import { INITIAL_KB_DATA } from '../data/mockData';

const useKnowledgeBase = () => {
    const [useForms, setUseForms] = useState(INITIAL_KB_DATA);
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [perPage, setPerPage] = useState(DEFAULT_ROWS_PER_PAGE);
    const [search, setSearch] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState('');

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
            form.title.toLowerCase().includes(input) ||
            form.description.toLowerCase().includes(input)
        );
    }, [useForms, debouncedSearch]);

    // pagination logic
    const totalPages = Math.max(1, Math.ceil(filteredForms.length / perPage));
    const page = Math.min(currentPage, totalPages);
    const paginated = filteredForms.slice((page - 1) * perPage, page * perPage);

    // form actions
    const addForm = (formData) => {
        setUseForms((prev) => [
            {id: Date.now(), createdAt: new Date().toISOString().split('T')[0], ...formData},
            ...prev
        ]);
        setIsDrawerOpen(false);
        setCurrentPage(1); // I am adding new form cards at the beginning of the page. So, currentPage is set to 1 inorder to see the latest card added.
    };

    const handlePerPageChange = (value) => {
        setPerPage(Number(value));
    }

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
        handlePerPageChange
    };
};

export default useKnowledgeBase;