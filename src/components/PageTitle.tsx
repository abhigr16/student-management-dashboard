interface PageTitleProps {
    title: string;
    description: string;
}
export function PageTitle({ title, description }: PageTitleProps) {
    return (
        <div>
            <h1 className="text-2xl font-semibold">
                {title}
            </h1>
            <p className="mt-1 text-zinc-500">{description}</p>
        </div>
    );
}