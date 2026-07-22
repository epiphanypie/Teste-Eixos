/* global React, ReactDOM, useTweaks, TweaksPanel, TweakSection, TweakColor, TweakRadio, TweakToggle */
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "roxo": "#7A5CF7",
  "emphasis": "sutil",
  "density": "generoso",
  "motion": true
}/*EDITMODE-END*/;

function TweaksApp() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  React.useEffect(() => {
    const r = document.documentElement;
    r.style.setProperty('--roxo', t.roxo);
    document.body.setAttribute('data-emphasis', t.emphasis);
    document.body.setAttribute('data-density', t.density);
    document.body.setAttribute('data-motion', t.motion ? 'on' : 'off');
  }, [t.roxo, t.emphasis, t.density, t.motion]);

  return (
    <TweaksPanel title="Tweaks">
      <TweakSection label="Cor" />
      <TweakColor label="Acento secundário" value={t.roxo}
        options={['#7A5CF7', '#00306E', '#B055FF', '#FC6147']}
        onChange={(v) => setTweak('roxo', v)} />
      <TweakRadio label="Uso da cor editorial" value={t.emphasis}
        options={['sutil', 'expressivo']}
        onChange={(v) => setTweak('emphasis', v)} />
      <TweakSection label="Layout" />
      <TweakRadio label="Densidade" value={t.density}
        options={['compacto', 'generoso']}
        onChange={(v) => setTweak('density', v)} />
      <TweakSection label="Movimento" />
      <TweakToggle label="Parênteses animados" value={t.motion}
        onChange={(v) => setTweak('motion', v)} />
    </TweaksPanel>
  );
}

ReactDOM.createRoot(document.getElementById('tweaks-root')).render(<TweaksApp />);
