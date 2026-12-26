import {notFound} from 'next/navigation'
import {resolveGuest} from '@/weddings/db'
import Invitation from '@/weddings/Invitation'
export const dynamic='force-dynamic'
export default async function Page({params}:{params:Promise<{token:string}>}){
 const {token}=await params
 const guest=await resolveGuest(token)
 if(!guest)notFound()
 return <Invitation wedding={guest.published} party={guest.party} token={token}/>
}
