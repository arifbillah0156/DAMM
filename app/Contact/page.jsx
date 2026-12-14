import ContactCard from "./ContactCard";

export default function ContactPage() {
    return (
        <div className="min-h-screen bg-blue-50  py-12 px-3 md:px-6  mt-2 rounded-xl border">
            <div className="max-w-4xl mx-auto text-center mb-12">
                <h1 className="text-4xl mt-4 font-bold text-indigo-700 galada-regular">যোগাযোগ</h1>
                <p className="mt-2 text-gray-700 lg:text-lg">মাদরাসার অফিসে যোগাযোগের জন্য নিচের তথ্য ব্যবহার করুন।</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
                <ContactCard
                    img="/Images/Contact_Image/Principal.jpg"
                    title="Principal"
                    phone="01919-916222"
                    whatsapp="+8801919916222"
                    name="Saif Uddin Ahmed Khondoker"
                    email="ksua1980@gmail.com"
                />
                <ContactCard
                    img="/Images/Contact_Image/Admin.jpg"
                    title="Chief Admin"
                    phone="01627-449269"
                    whatsapp="+8801627449269"
                    name="Khondoker Ibrahim Jasim"
                    email="azharmedia14@gmail.com"
                />

                <ContactCard
                    img="/Images/Contact_Image/MahmudulHassan.jpg"
                    title="Alim Co-ord"
                    phone="01736-716935"
                    whatsapp="+8801736716935"
                    name="Dr. Mahmudul Hassan Faruky"
                    email="hassanfaruky@gmail.com"
                />

                <ContactCard
                    img="/Images/Contact_Image/AbuSaleh.jpg"
                    title="Sr. Teacher & Co-ord"
                    phone="01997-049300"
                    whatsapp="+8801997049300"
                    name="Mohammad Abu Saleh"
                    email="mdabusaleh9996@gmail.com"
                />

                <ContactCard
                    img="/Images/Contact_Image/Ferdaus.jpg"
                    title="Librarian & Office Assistant"
                    phone="01718-442421"
                    whatsapp="+8801718442421"
                    name="Md. Ferdaus Hossain"
                    email="ferdaus442421@gmail.com"
                />

                <ContactCard
                    img="/Images/Contact_Image/ArifBillah.jpg" 
                    title="IT Officer"
                    phone="01844-838723"
                    whatsapp="+8801844838723"
                    name="Arif Billah"
                    email="arifbillah0156@gmail.com"
                />

            </div>
        </div>
    );
}
