import Spline from '@splinetool/react-spline';

export default function Scene() {
    return (
        <div className="fixed inset-0 z-0 pointer-events-auto">
            <Spline
                scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
                className="w-full h-full"
            />
        </div>
    );
}