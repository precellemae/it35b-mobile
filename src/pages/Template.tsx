//import { IonToolBar } from "@ionic/react"
import { IonMenuButton } from "@ionic/react"
import { IonButtons, IonContent, IonHeader, IonButton, IonPage, IonTitle, IonToolBar} from 

const Template:React.FC = () => {
    return(
        <IonPage>
            <IonHeader>
                <IonToolBar>
                    <IonButtons slot= "start">
                        <IonMenuButton></IonMenuButton>
                    </IonButtons>
                </IonToolBar>
            </IonHeader>
        </IonPage>
    );
};
