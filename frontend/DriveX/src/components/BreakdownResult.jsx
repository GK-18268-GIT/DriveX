
export default function BreakdownResult({ result, vehicleTypeLabel }) {
    if(!result) return null;

    return (
        <div className="mt-6 bg-teal-900 rounded-xl p-6 text-cream">
            <h3 className="font-heading text-amber-500 text-lg mb-4">Cost Breakdown          {vehicleTypeLabel ? `- ${vehicleTypeLabel}` : ''}
            </h3>
            <table className='w-full text-sm'>
                <tbody>
                    {result.items.map((item, idx) => (
                        <tr key = {idx} className='border-b border-white/10'>
                            <td className='py-2 text-cream/90'>{item.description}</td>
                            <td className="py-2 text-right font-mono whitespace-nowrap pl-4">Rs. {item.amount.toLocaleString()}</td>
                        </tr>
                    ))}

                    <tr className="border-t-2 border-amber-500">
                        <td className='py-3 font-semibold text-white'>Total</td>
                        <td className="py-3 text-right font-mono font-semibold text-white text-base">Rs. {result.total.toLocaleString()}</td>
                    </tr>

                </tbody>
            </table>

            {result.bookingId && (
                <p className="mt-3 text-xs text-cream/50 italic">Saved as booking #{result.bookingId}</p>
            )}

        </div>
    )

}