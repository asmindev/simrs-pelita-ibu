import { useForm } from '@inertiajs/react';
import { useState, type FormEvent } from 'react';

import { route } from '@/shared/lib/route';

export function useLoginForm() {
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    function submit(event: FormEvent) {
        event.preventDefault();
        post(route('login'), {
            onFinish: () => reset('password'),
        });
    }

    function togglePasswordVisibility() {
        setIsPasswordVisible((visible) => !visible);
    }

    return {
        data,
        setData,
        processing,
        errors,
        submit,
        isPasswordVisible,
        togglePasswordVisibility,
    };
}
