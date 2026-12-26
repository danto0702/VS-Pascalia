from manim import *

config.pixel_width, config.pixel_height, config.frame_rate = 1920, 1080, 30
config.background_color = "#0B1020"


class Prueba(Scene):
    """Todo cabe en la franja central: 4,5 unidades de ancho sobre 14,2.
    Nada baja de y=-0,5: ahí va el texto en pantalla de Remotion."""

    def construct(self):
        ejes = Axes(x_range=[0, 4], y_range=[0, 16, 4], x_length=3.0, y_length=2.4, tips=False).move_to(UP * 0.9)
        curva = ejes.plot(lambda x: x**2, color="#FFD23F", stroke_width=8)
        titulo = Text("Crece así", font_size=40, weight=BOLD).next_to(ejes, UP, buff=0.25)
        self.play(FadeIn(titulo, shift=DOWN * 0.3), Create(ejes), run_time=0.8)
        self.play(Create(curva), run_time=1.2)
        self.wait(0.5)
