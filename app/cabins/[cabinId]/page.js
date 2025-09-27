import {getCabin, getCabins} from "@/app/_lib/data-service";
import {id} from "date-fns/locale";
import Reservation from "@/app/_components/Reservation";
import {Suspense} from "react";
import Spinner from "@/app/_components/Spinner";
import Cabin from "@/app/_components/Cabin";

//generate meta Data for the page
export async function generateMetadata({params}) {
    const {name} = await getCabin(params.cabinId);
    return {title: `Cabin: ${name}`};
}

//generate all the dynamic routes as static pages by prefetching all their IDs
export async function generateStaticParams() {
    const cabins = await getCabins()
    const ids = cabins.map(cabin => ({cabinId: String(cabin.id)}))
    return ids
}

export default async function Page({params}) {
    const cabin = await getCabin(params.cabinId);

    const {id, name, maxCapacity, regularPrice, discount, image, description} =
        cabin;

    return (
        <div className="max-w-6xl mx-auto mt-8">
            <Cabin id={id} name={name} maxCapacity={maxCapacity} discount={discount} image={image}
                   description={description}/>
            <div>
                <h2 className="text-5xl font-semibold text-center mb-10 text-accent-400">
                    Reserve {name} today. Pay on arrival.
                </h2>
                <Suspense fallback={<Spinner/>}>
                    <Reservation cabin={cabin}/>
                </Suspense>
            </div>
        </div>
    );
}
