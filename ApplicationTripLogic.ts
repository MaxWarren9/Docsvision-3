import { ILayout } from "@docsvision/webclient/System/$Layout";
import { NumberControl } from "@docsvision/webclient/Platform/Number";
import { DateTimePicker } from "@docsvision/webclient/Platform/DateTimePicker";
import { $MessageBox } from "@docsvision/webclient/System/$MessageBox";
import { MessageBox } from "@docsvision/webclient/Helpers/MessageBox/MessageBox";
import { TextBox } from "@docsvision/webclient/Platform/TextBox";
import { TextArea } from "@docsvision/webclient/Platform/TextArea";

export class ApplicationTripLogic {
    
    /**
     * Проверяем поле на наличие заполненного поля "Сумма командировочных"
     * @param layout
     * @param control 
     */

    public async hasNonEmptyField(layout:ILayout): Promise<boolean> {
        const tripPay = layout.controls.tryGet<NumberControl>("number2");
        if (!tripPay || tripPay.params.value == null) {
            await layout.getService($MessageBox).showError('Поле \'Сумма командировочных\' не заполнено. \n Заполните и повторите сохранение.');
            return false;
        } 

        if (tripPay.params.value < 100) {
            await layout.getService($MessageBox).showError('Поле \'Сумма командировочных\' неверно заполнено. \n Заполните корректно и повторите сохранение.');
            return false;
        } 

        return true;
    }

    public async validateDates(layout: ILayout) {
        const dateStart = layout.controls.get<DateTimePicker>("dateTimePicker1");
        const dateEnd = layout.controls.get<DateTimePicker>("dateTimePicker2");
        const dateStartMillis = dateStart.params.value.getTime();
        const dateEndMillis = dateEnd.params.value.getTime();

        if (!dateStart || !dateEnd) {
            return false;
        }

        if (dateEndMillis - dateStartMillis <= 0 ) {
            MessageBox.ShowWarning('Даты командировки введены некорректно.');
            return false;
        }
        return true;
    }

    public async showCardInfo(layout: ILayout) {
        const cardName = layout.controls.get<TextBox>("documentName");
        const dateCreation = layout.controls.get<DateTimePicker>("dateTimePicker3");
        const dateStart  = layout.controls.get<DateTimePicker>("dateTimePicker1");
        const dateEnd = layout.controls.get<DateTimePicker>("dateTimePicker2");
        const TripBasis = layout.controls.get<TextArea>("textArea1");

        await layout.getService($MessageBox).showInfo(
            `Название: ${cardName.params.value} \n` + `Дата создания: ${dateCreation.params.value.toLocaleDateString('ru-RU')} \n` +
            `Период командировки: с ${dateStart.params.value.toLocaleDateString('ru-RU')} по ${dateEnd.params.value.toLocaleDateString('ru-RU')} \n` + `Основание для командировки: ${TripBasis.params.value}`);
    }
}