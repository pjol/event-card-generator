import QRCode from "react-qr-code";
import "dotenv/config"

const Card = ({ params }) => {
  const { code } = params;
  const url = process.env.APP_REDEEM_URL_PRE
    + code
    + process.env.APP_REDEEM_URL_POST

  return (
    <div style={{textAlign: "center", justifyContent: "center"}}>
      <img src="../icon.png" style={{
        height: "auto",
        width: "30%",
        marginBottom: "0",
        marginTop: "4vw",
        padding: "0"
      }}/>
      <div style={{textAlign: "center"}}>
        <h1 style={{
          margin: 0
        }}>Thank you from SFLuv!</h1>
        <h3 style={{margin: "2vh"}}>To redeem your tokens:</h3>
        <ol style={{textAlign: "left", width: "70%", margin: "auto", fontSize: "14px"}}>
          <li>Scan the QR code</li>
          <li>Download the app (CitizenWallet)</li>
          <li>Once downloaded, scan the QR again to claim your $SFLUV!</li>
        </ol>
      </div>

      <div style={{margin: "auto", marginTop: "3vh", height: "auto", width: "50%", textAlign: "center"}}>
        <QRCode
          size={256}
          style={{ height: "auto", maxWidth: "100%", width: "100%" }}
          value={url}
          viewBox={`0 0 256 256`}
        />
      </div>
    </div>

  )
}

export default Card