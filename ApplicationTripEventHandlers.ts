import { ILayout } from "@docsvision/webclient/System/$Layout";
import { DateTimePicker } from "@docsvision/webclient/Platform/DateTimePicker";
import { CancelableEventArgs } from "@docsvision/webclient/System/CancelableEventArgs";
import { ICardSavingEventArgs } from "@docsvision/webclient/System/ICardSavingEventArgs";
import { ApplicationTripLogic } from "../Logic/ApplicationTripLogic";
import { IDataChangedEventArgs } from "@docsvision/webclient/System/IDataChangedEventArgs";
import { CustomButton } from "@docsvision/webclient/Platform/CustomButton";

/**
 * Событие перед сохранением карточки
 * @param layout
 * @param args
 */

// Все функции, классы и переменные используемые за пределами модуля (т.е. файла)
// должны экспортироваться (содержать ключевое слово export в объявлении).

export async function ddApplicationTrip_cardSaving(layout: ILayout, args: CancelableEventArgs<ICardSavingEventArgs>) {
    if (!layout) {
        return;
    }

    let logic = new ApplicationTripLogic();
    args.wait;
    const filled = await logic.hasNonEmptyField(layout);

    if (!filled) {
        args.cancel();
        return;
    } 
    args.accept();
}

export async function ddApplicationTrip_dates(sender: DateTimePicker, e: IDataChangedEventArgs) {
    const logic = new ApplicationTripLogic();
    const valid = await logic.validateDates(sender.layout);
    if (!valid) {
        sender.params.value = e.oldValue;
    }
}

export async function ddApplicationTrip_showCardInfo(btn: CustomButton) {
    const logic = new ApplicationTripLogic();
    logic.showCardInfo(btn.layout);
}

