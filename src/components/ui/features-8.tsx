import { Card, CardContent } from '@/components/ui/card'
import { useLanguage } from '@/contexts/LanguageContext'
import { TrendingUp, Target, MessageSquare, Users, BarChart } from 'lucide-react'

type FeatureItem = {
    title: string
    description: string
}

interface FeaturesProps {
    items?: FeatureItem[]
}

export function Features({ items }: FeaturesProps) {
    const { t } = useLanguage()
    const fallbackItems: FeatureItem[] = [
        {
            title: t('benefits.guaranteedGrowth.title'),
            description: t('benefits.guaranteedGrowth.desc'),
        },
        {
            title: t('benefits.precisionTargeting.title'),
            description: t('benefits.precisionTargeting.desc'),
        },
        {
            title: t('benefits.dedicatedTeam.title'),
            description: t('benefits.dedicatedTeam.desc'),
        },
    ]
    const data = items && items.length >= 3 ? items : fallbackItems
    return (
        <section className="bg-gray-50 py-4 md:py-8 dark:bg-zinc-950/50">
            <div className="mx-auto max-w-3xl lg:max-w-5xl px-6">
                <div className="relative">
                    <div className="relative z-10 grid grid-cols-6 gap-3">
                        <Card className="relative col-span-full flex overflow-hidden lg:col-span-2 bg-white dark:bg-neutral-900/80 border border-gray-200 dark:border-white/10 hover:border-converzia-lime/30 transition-smooth transform-gpu hover-safe hover-animation-safe z-10"
                            style={{ willChange: 'transform', transition: 'transform 150ms ease-out' }}
                            onMouseMove={(e) => {
                                const el = e.currentTarget as HTMLDivElement;
                                // Disable tilt on coarse pointers (touch)
                                if (window && 'matchMedia' in window && window.matchMedia('(pointer: coarse)').matches) return;
                                const rect = el.getBoundingClientRect();
                                const x = (e.clientX - rect.left) / rect.width;
                                const y = (e.clientY - rect.top) / rect.height;
                                const rotateX = (0.5 - y) * 8; // tilt range
                                const rotateY = (x - 0.5) * 8;
                                el.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
                            }}
                            onMouseLeave={(e) => {
                                const el = e.currentTarget as HTMLDivElement;
                                el.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)';
                            }}>
                            <CardContent className="relative m-auto size-fit p-8 w-full">
                                <div className="pointer-events-none absolute -top-24 -right-24 w-56 h-56 rounded-full bg-converzia-lime/10 blur-3xl group-hover:bg-converzia-lime/20 transition-smooth" />
                                <div className="relative flex h-24 w-full max-w-56 items-center justify-center mx-auto">
                                    <svg className="absolute inset-0 size-full text-converzia-lime" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M3,25l2.6-4.2c1.5-2.3,4-3.8,6.8-3.8H19v0c0,2.2-1.8,4-4,4h-2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10"/>
                                        <path d="M16,21h7l1.2-1.6c1.1-1.5,2.9-2.4,4.8-2.4h0l-2.7,4.8c-1.4,2.6-4.2,4.2-7.1,4.2h0c-4.7,0-9.3,1.4-13.2,4l0,0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10"/>
                                        <path d="M18,10L18,10L18,10c0-3.9,3.1-7,7-7h0v0C25,6.9,21.9,10,18,10z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10"/>
                                        <path d="M18,13L18,13c-3.9,0-7-3.1-7-7v0h0C14.9,6,18,9.1,18,13L18,13z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10"/>
                                        <line x1="18" y1="2" x2="18" y2="17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10"/>
                                    </svg>
                                </div>
                                <h2 className="mt-6 text-center text-3xl font-semibold text-converzia-dark dark:text-white">{t('features.guaranteedGrowth.title')}</h2>
                            </CardContent>
                        </Card>
                        <Card className="relative col-span-full overflow-hidden sm:col-span-3 lg:col-span-2 bg-white dark:bg-neutral-900/80 border border-gray-200 dark:border-white/10 hover:border-converzia-lime/30 transition-smooth transform-gpu hover-safe hover-animation-safe z-10"
                            style={{ willChange: 'transform', transition: 'transform 150ms ease-out' }}
                            onMouseMove={(e) => {
                                const el = e.currentTarget as HTMLDivElement;
                                // Disable tilt on coarse pointers (touch)
                                if (window && 'matchMedia' in window && window.matchMedia('(pointer: coarse)').matches) return;
                                const rect = el.getBoundingClientRect();
                                const x = (e.clientX - rect.left) / rect.width;
                                const y = (e.clientY - rect.top) / rect.height;
                                const rotateX = (0.5 - y) * 8; // tilt range
                                const rotateY = (x - 0.5) * 8;
                                el.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
                            }}
                            onMouseLeave={(e) => {
                                const el = e.currentTarget as HTMLDivElement;
                                el.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)';
                            }}>
                            <CardContent className="p-8 text-center">
                                <div className="pointer-events-none absolute -top-24 -right-24 w-56 h-56 rounded-full bg-converzia-lime/10 blur-3xl group-hover:bg-converzia-lime/20 transition-smooth" />
                                <div className="flex h-28 items-center justify-center mb-6">
                                    <svg className="w-20 h-20 text-converzia-lime" viewBox="0 0 512 512" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                        <g>
                                            <path d="M342.02,222.885c14.999,24.405,23.823,53.006,23.823,83.691c0,88.446-71.947,160.398-160.406,160.398
                                                c-88.46,0-160.407-71.952-160.407-160.398c0-88.45,71.947-160.411,160.407-160.411c30.672,0,59.286,8.815,83.683,23.814
                                                l24.502-24.507c-30.952-20.844-68.161-33.026-108.185-33.026c-107.03,0-194.123,87.087-194.123,194.13
                                                c0,107.039,87.093,194.114,194.123,194.114c107.029,0,194.122-87.075,194.122-194.114c0-40.028-12.184-77.256-33.023-108.189
                                                L342.02,222.885z"/>
                                            <path d="M259.882,199.193c-16.365-8.338-34.835-13.146-54.445-13.146c-66.465,0-120.512,54.064-120.512,120.529
                                                c0,66.447,54.047,120.507,120.512,120.507s120.529-54.06,120.529-120.507c0-19.615-4.809-38.089-13.17-54.478l-25.813,25.813
                                                c3.19,9.017,5.268,18.574,5.268,28.664c0,47.854-38.956,86.791-86.813,86.791c-47.858,0-86.796-38.938-86.796-86.791
                                                c0-47.867,38.938-86.813,86.796-86.813c10.094,0,19.643,2.067,28.646,5.244L259.882,199.193z"/>
                                            <path d="M216.058,257.563c0.014-0.771,0.197-1.513,0.261-2.278c-3.524-0.743-7.146-1.16-10.882-1.16
                                                c-28.958,0-52.438,23.493-52.438,52.451c0,28.953,23.479,52.429,52.438,52.429c28.957,0,52.438-23.476,52.438-52.429
                                                c0-3.745-0.427-7.39-1.155-10.914c-0.771,0.063-1.513,0.247-2.27,0.266l-27.102,27.105c-5.134,5.103-11.932,7.912-19.161,7.912
                                                c-7.211,0-14.027-2.81-19.198-7.953c-10.571-10.571-10.571-27.784,0-38.378L216.058,257.563z"/>
                                            <path d="M500.35,84.713c-0.756-2.319-2.764-3.993-5.171-4.355l-55.184-7.719l-8.348-55.812c-0.38-2.414-2.044-4.415-4.363-5.188
                                                c-0.66-0.222-1.349-0.33-2.008-0.33c-1.696,0-3.36,0.677-4.58,1.902l-59.465,59.449c-1.448,1.441-2.108,3.491-1.811,5.499
                                                l5.794,39.554L238.662,244.27c-5.318,5.317-6.785,12.771-5.038,19.578l-32.717,32.685c-4.016,4.03-4.016,10.521,0,14.541
                                                c2.026,2.008,4.662,3.012,7.279,3.012c2.631,0,5.268-1.004,7.275-3.012l32.698-32.707c1.811,0.472,3.653,0.71,5.496,0.71
                                                c5.106,0,10.177-1.829,14.064-5.739l126.553-126.546l39.561,5.803c0.299,0.039,0.629,0.064,0.927,0.064
                                                c1.71,0,3.355-0.674,4.574-1.894l59.434-59.474C500.515,89.569,501.139,87.034,500.35,84.713z"/>
                                        </g>
                                    </svg>
                                </div>
                                <h2 className="text-lg font-medium transition text-converzia-dark dark:text-white mb-3">{t('features.precisionTargeting.title')}</h2>
                                <p className="text-foreground text-gray-700 dark:text-gray-300">{t('features.precisionTargeting.description')}</p>
                            </CardContent>
                        </Card>
                        <Card className="relative col-span-full overflow-hidden sm:col-span-3 lg:col-span-2 bg-white dark:bg-neutral-900/80 border border-gray-200 dark:border-white/10 hover:border-converzia-lime/30 transition-smooth transform-gpu hover-safe hover-animation-safe z-10"
                            style={{ willChange: 'transform', transition: 'transform 150ms ease-out' }}
                            onMouseMove={(e) => {
                                const el = e.currentTarget as HTMLDivElement;
                                // Disable tilt on coarse pointers (touch)
                                if (window && 'matchMedia' in window && window.matchMedia('(pointer: coarse)').matches) return;
                                const rect = el.getBoundingClientRect();
                                const x = (e.clientX - rect.left) / rect.width;
                                const y = (e.clientY - rect.top) / rect.height;
                                const rotateX = (0.5 - y) * 8; // tilt range
                                const rotateY = (x - 0.5) * 8;
                                el.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
                            }}
                            onMouseLeave={(e) => {
                                const el = e.currentTarget as HTMLDivElement;
                                el.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)';
                            }}>
                            <CardContent className="p-8">
                                <div className="pointer-events-none absolute -top-24 -right-24 w-56 h-56 rounded-full bg-converzia-lime/10 blur-3xl group-hover:bg-converzia-lime/20 transition-smooth" />
                                <div className="flex h-28 items-center justify-center mb-6">
                                    <MessageSquare className="w-16 h-16 text-converzia-lime" />
                                </div>
                                <h2 className="text-lg font-medium transition text-converzia-dark dark:text-white mb-3">{t('features.communication.title')}</h2>
                                <p className="text-gray-700 dark:text-gray-300">{t('features.communication.description')}</p>
                            </CardContent>
                        </Card>
                        <Card className="relative col-span-full overflow-hidden lg:col-span-3 bg-white dark:bg-neutral-900/80 border border-gray-200 dark:border-white/10 hover:border-converzia-lime/30 transition-smooth transform-gpu hover-safe hover-animation-safe z-10"
                            style={{ willChange: 'transform', transition: 'transform 150ms ease-out' }}
                            onMouseMove={(e) => {
                                const el = e.currentTarget as HTMLDivElement;
                                // Disable tilt on coarse pointers (touch)
                                if (window && 'matchMedia' in window && window.matchMedia('(pointer: coarse)').matches) return;
                                const rect = el.getBoundingClientRect();
                                const x = (e.clientX - rect.left) / rect.width;
                                const y = (e.clientY - rect.top) / rect.height;
                                const rotateX = (0.5 - y) * 8; // tilt range
                                const rotateY = (x - 0.5) * 8;
                                el.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
                            }}
                            onMouseLeave={(e) => {
                                const el = e.currentTarget as HTMLDivElement;
                                el.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)';
                            }}>
                            <CardContent className="grid p-8 sm:grid-cols-2">
                                <div className="pointer-events-none absolute -top-24 -right-24 w-56 h-56 rounded-full bg-converzia-lime/10 blur-3xl group-hover:bg-converzia-lime/20 transition-smooth" />
                                <div className="relative z-10 flex flex-col justify-between space-y-12 lg:space-y-6">
                                    <div className="space-y-2">
                                        <h2 className="group-hover:text-secondary-950 text-lg font-medium text-zinc-800 transition dark:text-white text-converzia-dark mb-3">{t('features.dedicatedTeam.title')}</h2>
                                        <p className="text-foreground text-gray-700 dark:text-gray-300">{t('features.dedicatedTeam.description')}</p>
                                    </div>
                                </div>
                                <div className="before:bg-(--color-border) relative mt-6 before:absolute before:inset-0 before:mx-auto before:w-px sm:-my-6 sm:-mr-6">
                                    <div className="relative flex h-full flex-col justify-center space-y-6 py-6">
                                        <div className="flex h-40 items-center justify-center">
                                            <svg className="w-32 h-32 text-converzia-lime" viewBox="0 0 512 512" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                                <g>
                                                    <g>
                                                        <path d="m256,127.8c19.8,0 35.4-16.7 35.4-35.4 0-19.8-15.6-35.4-35.4-35.4s-35.4,15.6-35.4,35.4c2.84217e-14,19.7 15.6,35.4 35.4,35.4zm0-52.2c9.4,0 15.6,7.3 15.6,15.6 0,8.3-7.3,15.6-15.6,15.6s-15.6-6.3-15.6-15.6c0-8.3 6.2-15.6 15.6-15.6z"/>
                                                        <path d="m112.1,325.9c-19.8,0-35.4,15.6-35.4,35.4s15.6,35.4 35.4,35.4c18.8,0 35.4-15.6 35.4-35.4s-15.6-35.4-35.4-35.4zm0,50c-8.3,0-15.6-7.3-15.6-15.6s6.3-15.6 15.6-15.6c8.3,0 15.6,7.3 15.6,15.6s-6.2,15.6-15.6,15.6z"/>
                                                        <path d="m399.9,289.4c-33,0-62,15.4-80.4,39.5l-54.1-49.3v-57.3c51-4.8 91.7-48.6 91.7-100.7 0-56.3-44.8-101.1-101.1-101.1s-101.1,45.8-101.1,101c0,53.1 40.8,96 91.7,100.7v56.7l-54.3,49.6c-18.4-23.9-47.4-39.2-80.2-39.2-56.3,0.1-101.1,44.9-101.1,101.2s45.9,101.1 101.1,101.1 101.1-44.8 101.1-101.1c0-16.1-3.7-31.3-10.2-44.7l52.6-48.4 53.3,48.6c-6.5,13.4-10.1,28.5-10.1,44.5 0,56.3 45.9,101.1 101.1,101.1 56.3,0 101.1-44.8 101.1-101.1s-44.8-101.1-101.1-101.1zm-333.3,168.4c5-15.8 19.3-26.7 36.2-26.7h18.8c16.8,0 31.1,10.9 36.2,26.7-13,8.8-28.7,14-45.5,14-17,0-32.7-5.2-45.7-14zm106.6-13.7c-9.9-18.8-29.5-31.8-51.6-31.8h-18.8c-23,0-42.7,12.3-52.1,31.2-12.3-14.3-19.8-32.8-19.8-53.1 0-44.8 36.5-81.3 81.3-81.3 43.8,0 81.3,36.5 81.3,81.3-0.1,20.6-7.7,39.4-20.3,53.7zm82.8-241.3c-16.9,0-32.5-5.2-45.5-14 5-15.8 19.3-26.7 36.2-26.7h18.8c16.8,0 31.1,10.9 36.2,26.7-13.2,8.9-28.8,14-45.7,14zm-81.3-81.3c0-44.8 36.5-81.3 81.3-81.3s81.3,36.5 81.3,81.3c0,20.5-7.7,39.3-20.3,53.6-9.9-18.8-29.5-31.8-51.6-31.8h-18.8c-23,0-42.7,12.3-52.1,31.2-12.3-14.1-19.8-32.7-19.8-53zm179.6,336.3c5-15.8 19.3-26.7 36.2-26.7h18.8c16.8,0 31.1,10.9 36.2,26.7-13,8.8-28.7,14-45.5,14s-32.7-5.2-45.7-14zm106.6-13.7c-9.9-18.8-29.5-31.8-51.6-31.8h-18.8c-23,0-42.7,12.3-52.1,31.2-12.3-14.3-19.8-32.8-19.8-53.1 0-44.8 36.5-81.3 81.3-81.3s81.3,36.5 81.3,81.3c5.68434e-14,20.6-7.7,39.4-20.3,53.7z"/>
                                                        <path d="m399.9,325.9c-19.8,0-35.4,15.6-35.4,35.4s15.6,35.4 35.4,35.4 35.4-15.6 35.4-35.4-15.6-35.4-35.4-35.4zm0,50c-8.3,0-15.6-7.3-15.6-15.6s6.3-15.6 15.6-15.6 15.6,7.3 15.6,15.6-6.2,15.6-15.6,15.6z"/>
                                                    </g>
                                                </g>
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                        <Card className="relative col-span-full overflow-hidden lg:col-span-3 bg-white dark:bg-neutral-900/80 border border-gray-200 dark:border-white/10 hover:border-converzia-lime/30 transition-smooth transform-gpu hover-safe hover-animation-safe z-10"
                            style={{ willChange: 'transform', transition: 'transform 150ms ease-out' }}
                            onMouseMove={(e) => {
                                const el = e.currentTarget as HTMLDivElement;
                                // Disable tilt on coarse pointers (touch)
                                if (window && 'matchMedia' in window && window.matchMedia('(pointer: coarse)').matches) return;
                                const rect = el.getBoundingClientRect();
                                const x = (e.clientX - rect.left) / rect.width;
                                const y = (e.clientY - rect.top) / rect.height;
                                const rotateX = (0.5 - y) * 8; // tilt range
                                const rotateY = (x - 0.5) * 8;
                                el.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
                            }}
                            onMouseLeave={(e) => {
                                const el = e.currentTarget as HTMLDivElement;
                                el.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)';
                            }}>
                            <CardContent className="grid h-full p-8 sm:grid-cols-2">
                                <div className="pointer-events-none absolute -top-24 -right-24 w-56 h-56 rounded-full bg-converzia-lime/10 blur-3xl group-hover:bg-converzia-lime/20 transition-smooth" />
                                <div className="relative z-10 flex flex-col justify-between space-y-12 lg:space-y-6">
                                    <div className="space-y-2">
                                        <h2 className="text-lg font-medium transition text-converzia-dark dark:text-white mb-3">{t('features.continuousOptimization.title')}</h2>
                                        <p className="text-foreground text-gray-700 dark:text-gray-300">{t('features.continuousOptimization.description')}</p>
                                    </div>
                                </div>
                                <div className="before:bg-(--color-border) relative mt-6 before:absolute before:inset-0 before:mx-auto before:w-px sm:-my-6 sm:-mr-6">
                                    <div className="relative flex h-full flex-col justify-center space-y-6 py-6">
                                        <div className="flex h-40 items-center justify-center">
                                            <svg className="w-32 h-32 text-converzia-lime" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M13,3a7,7,0,0,0,0,14A5,5,0,0,0,13,7a3,3,0,0,0,0,6,1,1,0,0,0,0-2,1,1,0,0,1,0-2,3,3,0,0,1,0,6A5,5,0,0,1,13,5a7,7,0,0,1,0,14,9,9,0,0,1-9-9,1,1,0,0,0-2,0A11,11,0,0,0,13,21,9,9,0,0,0,13,3Z"/>
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </section>
    )
}

