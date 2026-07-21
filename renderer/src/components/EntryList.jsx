import EntryCard from './EntryCard.jsx'
import { CATEGORIAS } from '../constants.js'

function EntryList({ entries }) {
    const porCategoria = CATEGORIAS.map((categoria) => ({
        categoria,
        items: entries.filter((entry) => entry.categoria === categoria),
    }))

    return (
        <div>
            {porCategoria.map(({ categoria, items }) => (
                <section className="category-section" key={categoria}>
                    <h2>{categoria}</h2>
                    {items.length === 0 ? (
                        <p className="category-empty">Sin entradas todavía.</p>
                    ) : (
                        items.map((entry) => <EntryCard key={entry.id} entry={entry} />)
                    )}
                </section>
            ))}
        </div>
    )
}

export default EntryList