export interface SliderHandle{go(direction:'<'|'>',instant?:boolean):void;destroy():void}
export interface SliderPort{mount(element:HTMLElement,kind:'occasions'|'catalog'):Promise<SliderHandle>}
