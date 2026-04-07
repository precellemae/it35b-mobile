import { IonPage, IonHeader, IonToolBar, IonButtons, IonMenuButton, IonTitle, IonContent, IonButton, useIonRouter} from "@ionic/react";


const Login:React.FC = () => {
    const navigation = useIonRouter();

    const doLogin = () => {
        navigation.push('/app', 'forward', 'replace');
    }
    return(
        <IonPage>
            <IonHeader>
                <IonToolBar>
                    <IonButtons slot= "start">
                        <IonMenuButton></IonMenuButton>
                    </IonButtons>
                    <IonTitle>Login</IonTitle>
                </IonToolBar>
            </IonHeader>
        </IonPage>
    )
}
