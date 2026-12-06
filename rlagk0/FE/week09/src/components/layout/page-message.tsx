export function PageMessage({ message }: { message: string }) {
    return (
        <main className="flex-1">
            <p className="py-20 text-center text-[#727887]">{message}</p>
        </main>
    );
}
