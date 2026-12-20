type Language = 'EN' | 'DE';
export declare function mount(element: HTMLElement, initialLang: Language): {
    update(nextLang: Language): void;
    unmount(): void;
};
export {};
