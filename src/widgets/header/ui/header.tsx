export function Header() {
  return (
    <header className={'border-b bg-card'}>
      <div
        className={
          'container mx-auto px-4 py-4 flex items-center justify-between'
        }
      >
        <span className={'text-xl font-bold tracking-tighter text-primary'}>
          Posts<span className={'font-light opacity-60'}>Hub</span>
        </span>
      </div>
    </header>
  );
}
