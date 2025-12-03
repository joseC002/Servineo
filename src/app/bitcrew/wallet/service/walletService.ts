export const getWalletStatus = async (usuario: string) => {
  try {
    const response = await fetch(`https://back-tercersprint.onrender.com/api/wallet/${usuario}`);
    //const response = await fetch(`https://wallletback.vercel.app/api/wallet/${usuario}`);
    if (!response.ok) throw new Error('Error al obtener el estado de la billetera');
    const data = await response.json();
    return data.billetera;
  } catch (error) {
    console.error('❌ Error consultando billetera:', error);
    return null;
  }
};
